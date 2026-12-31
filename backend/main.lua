local fs = require("fs")
local json = require("json")
local logger = require("logger")
local millennium = require("millennium")
local utils = require("utils")

local DEFAULT_EXCLUDED = {}

local function get_plugin_dir()
    return fs.parent_path(utils.get_backend_path())
end

local function read_text(path)
    local f, err = io.open(path, "rb")
    if not f then
        return nil, err
    end
    local content = f:read("*a")
    f:close()
    return content
end

local function write_text(path, content)
    local f, err = io.open(path, "wb")
    if not f then
        return false, err
    end
    f:write(content)
    f:close()
    return true
end

local function read_json_file(path)
    local raw = read_text(path)
    if not raw or raw == "" then
        return nil
    end
    local ok, decoded = pcall(json.decode, raw)
    if ok and type(decoded) == "table" then
        return decoded
    end
    return nil
end

local function write_json_file(path, tbl)
    local ok, encoded = pcall(json.encode, tbl)
    if not ok then
        return false, encoded
    end
    return write_text(path, encoded)
end

local function load_settings()
    local plugin_dir = get_plugin_dir()
    local settings_path = fs.join(plugin_dir, "settings.json")
    local data = read_json_file(settings_path)
    if not data then
        data = {
            mode = "daily",
            excluded = DEFAULT_EXCLUDED,
        }
        write_json_file(settings_path, data)
    end
    if data.mode ~= "daily" and data.mode ~= "every_start" then
        data.mode = "daily"
    end
    if type(data.excluded) ~= "table" then
        data.excluded = {}
    end
    return data
end

local function load_state()
    local plugin_dir = get_plugin_dir()
    local state_path = fs.join(plugin_dir, "state.json")
    local data = read_json_file(state_path)
    if data then
        return data
    end
    local legacy_txt = read_text(fs.join(plugin_dir, "state.txt"))
    if legacy_txt then
        local trimmed = legacy_txt:match("^%s*(.-)%s*$")
        if trimmed ~= "" then
            return { last_date = trimmed, last_theme = "" }
        end
    end
    return { last_date = "", last_theme = "" }
end

local function save_state(last_date, last_theme)
    local state_path = fs.join(get_plugin_dir(), "state.json")
    return write_json_file(state_path, {
        last_date = last_date,
        last_theme = last_theme or "",
    })
end

local function list_all_themes()
    local themes_dir = fs.join(millennium.steam_path(), "millennium", "themes")
    local entries, err = fs.list(themes_dir)
    if not entries then
        return {}, err
    end
    local valid = {}
    for _, entry in ipairs(entries) do
        if entry.is_directory and fs.exists(fs.join(entry.path, "skin.json")) then
            table.insert(valid, entry.name)
        end
    end
    table.sort(valid, function(a, b)
        return a:lower() < b:lower()
    end)
    return valid
end

local function get_active_theme()
    local config_path = fs.join(millennium.steam_path(), "millennium", "config", "config.json")
    local config_text = read_text(config_path)
    if not config_text then
        return ""
    end
    return config_text:match('"activeTheme"%s*:%s*"([^"]*)"') or ""
end

local function apply_random_theme(force)
    local settings = load_settings()
    local state = load_state()
    local today = os.date("%Y-%m-%d")

    if not force and settings.mode == "daily" and state.last_date == today then
        logger:info("Daily Random Theme: tema gia estratto oggi (" .. today .. ").")
        return false, state.last_theme, "already_rolled_today"
    end

    local all_themes, list_err = list_all_themes()
    if #all_themes == 0 then
        logger:error("Daily Random Theme: nessun tema trovato (" .. tostring(list_err) .. ").")
        return false, nil, "no_themes"
    end

    local excluded_map = {}
    for _, name in ipairs(settings.excluded) do
        excluded_map[name] = true
    end

    local candidates = {}
    for _, name in ipairs(all_themes) do
        if not excluded_map[name] then
            table.insert(candidates, name)
        end
    end

    if #candidates == 0 then
        logger:error("Daily Random Theme: tutti i temi sono esclusi.")
        return false, nil, "all_excluded"
    end

    local config_path = fs.join(millennium.steam_path(), "millennium", "config", "config.json")
    local config_text, read_err = read_text(config_path)
    if not config_text then
        logger:error("Daily Random Theme: impossibile leggere config.json (" .. tostring(read_err) .. ").")
        return false, nil, "read_error"
    end

    local current_theme = config_text:match('"activeTheme"%s*:%s*"([^"]*)"') or ""
    local pool = {}
    for _, name in ipairs(candidates) do
        if name ~= current_theme then
            table.insert(pool, name)
        end
    end
    if #pool == 0 then
        pool = candidates
    end

    math.randomseed(os.time() + math.floor(os.clock() * 1000))
    local chosen = pool[math.random(#pool)]

    local updated_text, count = config_text:gsub(
        '("activeTheme"%s*:%s*")([^"]*)(")',
        '%1' .. chosen:gsub("%%", "%%%%") .. '%3',
        1
    )
    if count ~= 1 then
        logger:error("Daily Random Theme: sostituzione activeTheme non riuscita.")
        return false, nil, "write_error"
    end

    local ok, write_err = write_text(config_path, updated_text)
    if not ok then
        logger:error("Daily Random Theme: errore scrittura config.json (" .. tostring(write_err) .. ").")
        return false, nil, "write_error"
    end

    save_state(today, chosen)
    logger:info("Daily Random Theme: tema impostato da '" .. current_theme .. "' a '" .. chosen .. "' (" .. today .. ").")
    return true, chosen, "ok"
end

function GetStatus(payload)
    local settings = load_settings()
    local state = load_state()
    local all_themes = list_all_themes()
    local active = get_active_theme()
    return json.encode({
        mode = settings.mode,
        excluded = settings.excluded,
        themes = all_themes,
        activeTheme = active,
        lastDate = state.last_date or "",
        lastTheme = state.last_theme or "",
    })
end

function SaveSettings(payload)
    local ok, data = pcall(json.decode, payload or "{}")
    if not ok or type(data) ~= "table" then
        return json.encode({ ok = false, error = "invalid_payload" })
    end
    local settings = load_settings()
    if data.mode == "daily" or data.mode == "every_start" then
        settings.mode = data.mode
    end
    if type(data.excluded) == "table" then
        settings.excluded = data.excluded
    end
    local saved, err = write_json_file(fs.join(get_plugin_dir(), "settings.json"), settings)
    if not saved then
        return json.encode({ ok = false, error = tostring(err) })
    end
    return json.encode({ ok = true, mode = settings.mode, excluded = settings.excluded })
end

function RollNow(payload)
    local changed, chosen, reason = apply_random_theme(true)
    return json.encode({
        ok = changed,
        chosen = chosen or "",
        reason = reason or "",
        activeTheme = get_active_theme(),
        lastDate = os.date("%Y-%m-%d"),
    })
end

local function on_load()
    local ok, err = pcall(apply_random_theme, false)
    if not ok then
        logger:error("Daily Random Theme errore: " .. tostring(err))
    end
    millennium.ready()
end

local function on_frontend_loaded()
end

local function on_unload()
end

return {
    on_load = on_load,
    on_frontend_loaded = on_frontend_loaded,
    on_unload = on_unload,
}
