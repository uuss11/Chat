/**
 * REZA CHAT — V2 Intelligent Global & Seasonal Theme Engine
 * Timezone: Asia/Baghdad (always deterministic regardless of visitor device TZ)
 *
 * Priority Resolution Order:
 *  1. Owner's manual global override (mode === 'manual' && manualThemeId)
 *  2. Active special-occasion theme (valentine, iraqi, halloween, christmas, newyear)
 *  3. Active seasonal theme (autumn)
 *  4. User's saved personal theme
 *  5. Default website theme ('calm')
 */

export const THEME_TIMEZONE = 'Asia/Baghdad';
export const GLOBAL_THEME_DB_PATH = 'settings/globalTheme';
export const GLOBAL_THEME_CACHE_KEY = 'reza_global_theme_config_v1';
export const PERSONAL_THEME_KEY = 'chat-theme';
export const DEFAULT_THEME_ID = 'calm';

export const BUILTIN_THEMES = [
    // ── Standard Themes (14 existing, completely redesigned) ──
    {
        id: 'calm',
        name: 'هادئ',
        nameEn: 'Calm Sage',
        category: 'standard',
        description: 'أخضر رمادي هادئ ومتوازن للراحة الطويلة.',
        primary: '#86c1b2',
        secondary: '#3d635d',
        accent: '#d6be8f',
        metaColor: '#0f1617',
        isLight: false
    },
    {
        id: 'light',
        name: 'فاتح',
        nameEn: 'Editorial Light',
        category: 'standard',
        description: 'إضاءة نهارية نقية بلمسة ورقية أنيقة.',
        primary: '#2c7267',
        secondary: '#5d938a',
        accent: '#a47e42',
        metaColor: '#f3f6f4',
        isLight: true
    },
    {
        id: 'ocean',
        name: 'أوشن',
        nameEn: 'Deep Ocean',
        category: 'standard',
        description: 'أعماق المحيط الهادئة مع زرقة كريستالية متزنة.',
        primary: '#38bdf8',
        secondary: '#0369a1',
        accent: '#67e8f9',
        metaColor: '#06131f',
        isLight: false
    },
    {
        id: 'purple',
        name: 'بنفسجي',
        nameEn: 'Royal Velvet',
        category: 'standard',
        description: 'بنفسجي ملكي مخملي بلمسات ليلكية راقية.',
        primary: '#c4b5fd',
        secondary: '#6d28d9',
        accent: '#e879f9',
        metaColor: '#120a24',
        isLight: false
    },
    {
        id: 'sunset',
        name: 'غروب',
        nameEn: 'Terracotta Sunset',
        category: 'standard',
        description: 'دفء الغروب بين الكهرمان والنحاسي الهادئ.',
        primary: '#fb923c',
        secondary: '#be123c',
        accent: '#fbbf24',
        metaColor: '#1a0e0e',
        isLight: false
    },
    {
        id: 'emerald',
        name: 'زمرد',
        nameEn: 'Botanical Emerald',
        category: 'standard',
        description: 'زمرد نقي وأخضر غابات عميق بوضوح عالٍ.',
        primary: '#34d399',
        secondary: '#047857',
        accent: '#a7f3d0',
        metaColor: '#061813',
        isLight: false
    },
    {
        id: 'rose',
        name: 'وردي',
        nameEn: 'Velvet Rose',
        category: 'standard',
        description: 'وردي هادئ ومطفأ يجمع الرقة بالفخامة.',
        primary: '#f9a8d4',
        secondary: '#be185d',
        accent: '#fda4af',
        metaColor: '#1b0d14',
        isLight: false
    },
    {
        id: 'gold',
        name: 'ذهبي',
        nameEn: 'Obsidian Gold',
        category: 'standard',
        description: 'فخامة الأسود العميق مع ذهب مصقول متزن.',
        primary: '#e5c158',
        secondary: '#9c7120',
        accent: '#f6df98',
        metaColor: '#110f0a',
        isLight: false
    },
    {
        id: 'midnight',
        name: 'منتصف الليل',
        nameEn: 'Midnight Slate',
        category: 'standard',
        description: 'كحلي ليلي صافي ونيلي هادئ للتركيز.',
        primary: ' #8da2fb',
        secondary: '#4338ca',
        accent: '#c4b5fd',
        metaColor: '#060913',
        isLight: false
    },
    {
        id: 'cherry',
        name: 'كرزي',
        nameEn: 'Dark Cherry',
        category: 'standard',
        description: 'عنابي كرزي عميق بلمسات قرمزية دافئة.',
        primary: '#fb7185',
        secondary: '#9f1239',
        accent: '#fecdd3',
        metaColor: '#17080b',
        isLight: false
    },
    {
        id: 'arctic',
        name: 'جليدي',
        nameEn: 'Nordic Arctic',
        category: 'standard',
        description: 'برودة الشمال الصافية مع تدرجات ثلجية راقية.',
        primary: '#7dd3fc',
        secondary: '#0e7490',
        accent: '#bae6fd',
        metaColor: '#071720',
        isLight: false
    },
    {
        id: 'lavender',
        name: 'لافندر',
        nameEn: 'Soft Lavender',
        category: 'standard',
        description: 'لافندر ضبابي ناعم بطابع ليلي مريح للعين.',
        primary: '#d8b4fe',
        secondary: '#7e22ce',
        accent: '#f5d0fe',
        metaColor: '#160d24',
        isLight: false
    },
    {
        id: 'neon',
        name: 'نيون',
        nameEn: 'Refined Cyber',
        category: 'standard',
        description: 'أخضر إلكتروني متحكم فيه على فحم داكن بدون ضجيج.',
        primary: '#4ade80',
        secondary: '#0d9488',
        accent: '#22d3ee',
        metaColor: '#071210',
        isLight: false
    },
    {
        id: 'coffee',
        name: 'قهوة',
        nameEn: 'Espresso Roast',
        category: 'standard',
        description: 'إسبريسو دافئ وكراميل محمّص بأجواء مقهى راقٍ.',
        primary: '#d7a978',
        secondary: '#7c4a21',
        accent: '#e9c89b',
        metaColor: '#150f0c',
        isLight: false
    },

    // ── Special Occasion Themes (5 new) ──
    {
        id: 'valentine',
        name: 'عيد الحب',
        nameEn: "Valentine's Day",
        category: 'occasion',
        description: 'عنابي دافئ ووردي مخملي ولمسات عاجية راقية.',
        primary: '#e87996',
        secondary: '#7c1d38',
        accent: '#f5ccd6',
        metaColor: '#1b0b11',
        isLight: false,
        icon: 'fa-heart',
        priority: 2
    },
    {
        id: 'iraqi',
        name: 'اليوم الوطني العراقي',
        nameEn: 'Iraqi National Day',
        category: 'occasion',
        description: 'هوية عراقية راقية مستوحاة من ألوان العلم والزخرفة الرافدينية.',
        primary: '#d4a84f',
        secondary: '#007a3d',
        accent: '#ce1126',
        metaColor: '#0b0e0c',
        isLight: false,
        icon: 'fa-landmark',
        priority: 2
    },
    {
        id: 'halloween',
        name: 'هالوين',
        nameEn: 'Halloween',
        category: 'occasion',
        description: 'فحم ليلي غامض مع نحاسي محترق ولمسة بنفسجية خافتة.',
        primary: '#ea6c24',
        secondary: '#5b2a86',
        accent: '#f59e0b',
        metaColor: '#0e0b12',
        isLight: false,
        icon: 'fa-moon',
        priority: 2
    },
    {
        id: 'christmas',
        name: 'عيد الميلاد',
        nameEn: 'Christmas',
        category: 'occasion',
        description: 'أخضر صنوبري عميق وعنابي دافئ ولمسات ذهبية احتفالية.',
        primary: '#c9a66b',
        secondary: '#14532d',
        accent: '#9f1d2c',
        metaColor: '#081812',
        isLight: false,
        icon: 'fa-snowflake',
        priority: 2
    },
    {
        id: 'newyear',
        name: 'رأس السنة',
        nameEn: 'New Year',
        category: 'occasion',
        description: 'كحلي منتصف الليل مع شامبانيا وفضة احتفالية فاخرة.',
        primary: '#e2c992',
        secondary: '#1e2f56',
        accent: '#cbd5e1',
        metaColor: '#060c1a',
        isLight: false,
        icon: 'fa-sparkles',
        priority: 2
    },

    // ── Seasonal Themes (1 new) ──
    {
        id: 'autumn',
        name: 'الخريف',
        nameEn: 'Autumn',
        category: 'seasonal',
        description: 'كهرمان دافئ وصدأ وزيتوني عميق بأجواء خريفية هادئة.',
        primary: '#d98a4e',
        secondary: '#5c4b2c',
        accent: '#e8c391',
        metaColor: '#17110b',
        isLight: false,
        icon: 'fa-leaf',
        priority: 3
    }
].map(t => ({ ...t, primary: t.primary.trim() }));

export const DEFAULT_OCCASION_SCHEDULE = {
    valentine: {
        id: 'valentine',
        label: 'عيد الحب',
        labelEn: "Valentine's Day",
        type: 'occasion', // priority 2
        enabled: true,
        startMonth: 2,
        startDay: 14,
        endMonth: 2,
        endDay: 14
    },
    iraqi: {
        id: 'iraqi',
        label: 'اليوم الوطني العراقي',
        labelEn: 'Iraqi National Day',
        type: 'occasion',
        enabled: true,
        startMonth: 10,
        startDay: 3,
        endMonth: 10,
        endDay: 3
    },
    halloween: {
        id: 'halloween',
        label: 'هالوين',
        labelEn: 'Halloween',
        type: 'occasion',
        enabled: true,
        startMonth: 10,
        startDay: 31,
        endMonth: 10,
        endDay: 31
    },
    christmas: {
        id: 'christmas',
        label: 'عيد الميلاد',
        labelEn: 'Christmas',
        type: 'occasion',
        enabled: true,
        startMonth: 12,
        startDay: 24,
        endMonth: 12,
        endDay: 26
    },
    newyear: {
        id: 'newyear',
        label: 'رأس السنة',
        labelEn: 'New Year',
        type: 'occasion',
        enabled: true,
        startMonth: 12,
        startDay: 31,
        endMonth: 1,
        endDay: 2
    },
    autumn: {
        id: 'autumn',
        label: 'الخريف',
        labelEn: 'Autumn',
        type: 'seasonal', // priority 3
        enabled: true,
        startMonth: 9,
        startDay: 22,
        endMonth: 12,
        endDay: 20
    }
};

export function getThemeMeta(id) {
    return BUILTIN_THEMES.find(t => t.id === id) || null;
}

/**
 * Returns { year, month, day, key } in Asia/Baghdad timezone.
 */
export function getBaghdadDateParts(dateInput = new Date()) {
    const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
    try {
        const formatter = new Intl.DateTimeFormat('en-CA', {
            timeZone: THEME_TIMEZONE,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        const parts = formatter.formatToParts(date);
        const year = Number(parts.find(p => p.type === 'year')?.value);
        const month = Number(parts.find(p => p.type === 'month')?.value);
        const day = Number(parts.find(p => p.type === 'day')?.value);
        if (year && month && day) {
            return {
                year,
                month,
                day,
                mmdd: month * 100 + day,
                key: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            };
        }
    } catch {
        // Fallback: Asia/Baghdad is UTC+3 with no DST
    }
    const utcPlus3 = new Date(date.getTime() + 3 * 3600 * 1000);
    const year = utcPlus3.getUTCFullYear();
    const month = utcPlus3.getUTCMonth() + 1;
    const day = utcPlus3.getUTCDate();
    return {
        year,
        month,
        day,
        mmdd: month * 100 + day,
        key: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    };
}

export function isValidMonthDay(month, day) {
    const m = Number(month);
    const d = Number(day);
    if (!Number.isInteger(m) || !Number.isInteger(d)) return false;
    if (m < 1 || m > 12 || d < 1) return false;
    const maxDays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
    return d <= maxDays;
}

/**
 * Checks whether a Baghdad MMDD value falls within [start, end],
 * seamlessly wrapping across the year boundary (e.g. Dec 31 -> Jan 2).
 */
export function isDateInScheduleWindow(mmdd, entry) {
    if (!entry || entry.enabled === false) return false;
    if (!isValidMonthDay(entry.startMonth, entry.startDay) || !isValidMonthDay(entry.endMonth, entry.endDay)) {
        return false;
    }
    const start = Number(entry.startMonth) * 100 + Number(entry.startDay);
    const end = Number(entry.endMonth) * 100 + Number(entry.endDay);
    if (start <= end) {
        return mmdd >= start && mmdd <= end;
    }
    // Crosses year boundary (e.g., 1231 -> 102)
    return mmdd >= start || mmdd <= end;
}

export function normalizeSchedule(rawSchedule) {
    const out = {};
    for (const [id, def] of Object.entries(DEFAULT_OCCASION_SCHEDULE)) {
        const raw = rawSchedule?.[id] || {};
        const startMonth = isValidMonthDay(raw.startMonth, raw.startDay) ? Number(raw.startMonth) : def.startMonth;
        const startDay = isValidMonthDay(raw.startMonth, raw.startDay) ? Number(raw.startDay) : def.startDay;
        const endMonth = isValidMonthDay(raw.endMonth, raw.endDay) ? Number(raw.endMonth) : def.endMonth;
        const endDay = isValidMonthDay(raw.endMonth, raw.endDay) ? Number(raw.endDay) : def.endDay;
        out[id] = {
            ...def,
            enabled: typeof raw.enabled === 'boolean' ? raw.enabled : def.enabled,
            startMonth,
            startDay,
            endMonth,
            endDay
        };
    }
    return out;
}

export function normalizeGlobalThemeConfig(raw) {
    const mode = raw?.mode === 'manual' ? 'manual' : 'auto';
    const manualThemeId = typeof raw?.manualThemeId === 'string' ? raw.manualThemeId.trim() : '';
    return {
        mode,
        manualThemeId,
        activeOccasionId: typeof raw?.activeOccasionId === 'string' ? raw.activeOccasionId : null,
        schedule: normalizeSchedule(raw?.schedule),
        updatedAt: Number(raw?.updatedAt || 0),
        updatedBy: typeof raw?.updatedBy === 'string' ? raw.updatedBy : ''
    };
}

export function createDefaultGlobalThemeConfig() {
    return normalizeGlobalThemeConfig({ mode: 'auto', manualThemeId: '', schedule: DEFAULT_OCCASION_SCHEDULE });
}

/**
 * Returns the active scheduled occasion (special occasions take precedence over seasonal).
 */
export function getActiveScheduledOccasion(schedule, dateInput = new Date()) {
    const normalized = normalizeSchedule(schedule);
    const { mmdd } = getBaghdadDateParts(dateInput);
    const specialMatches = [];
    const seasonalMatches = [];
    for (const entry of Object.values(normalized)) {
        if (!isDateInScheduleWindow(mmdd, entry)) continue;
        if (entry.type === 'occasion') specialMatches.push(entry);
        else seasonalMatches.push(entry);
    }
    if (specialMatches.length > 0) return specialMatches[0];
    if (seasonalMatches.length > 0) return seasonalMatches[0];
    return null;
}

/**
 * Computes the next upcoming enabled occasion starting after today in Asia/Baghdad.
 */
export function getNextScheduledOccasion(schedule, dateInput = new Date()) {
    const normalized = normalizeSchedule(schedule);
    const today = getBaghdadDateParts(dateInput);
    const todayUtc = Date.UTC(today.year, today.month - 1, today.day);
    let best = null;
    for (const entry of Object.values(normalized)) {
        if (!entry.enabled) continue;
        let startYear = today.year;
        let candidateUtc = Date.UTC(startYear, entry.startMonth - 1, entry.startDay);
        if (candidateUtc <= todayUtc) {
            startYear += 1;
            candidateUtc = Date.UTC(startYear, entry.startMonth - 1, entry.startDay);
        }
        const daysAway = Math.round((candidateUtc - todayUtc) / 86400000);
        if (!best || daysAway < best.daysAway || (daysAway === best.daysAway && entry.type === 'occasion' && best.entry.type !== 'occasion')) {
            best = {
                entry,
                year: startYear,
                daysAway,
                dateLabel: formatOccasionDate(entry.startMonth, entry.startDay)
            };
        }
    }
    return best;
}

const AR_MONTHS = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

export function formatOccasionDate(month, day) {
    const mName = AR_MONTHS[(Number(month) || 1) - 1] || '';
    return `${Number(day)} ${mName}`;
}

export function formatOccasionRange(entry) {
    if (!entry) return '';
    const start = formatOccasionDate(entry.startMonth, entry.startDay);
    const end = formatOccasionDate(entry.endMonth, entry.endDay);
    return start === end ? start : `${start} – ${end}`;
}

/**
 * Deterministic 5-level theme priority resolver.
 */
export function resolveActiveTheme({ globalConfig, personalThemeId, customThemes = {}, dateInput = new Date() } = {}) {
    const config = normalizeGlobalThemeConfig(globalConfig);
    const isValidTheme = id => Boolean(id && (getThemeMeta(id) || customThemes?.[id]));

    // 1. Owner manual global override
    if (config.mode === 'manual' && isValidTheme(config.manualThemeId)) {
        return {
            themeId: config.manualThemeId,
            source: 'manual-override',
            occasion: getActiveScheduledOccasion(config.schedule, dateInput),
            isGlobalLocked: true
        };
    }

    // 2 & 3. Active special occasion (priority 2) or seasonal theme (priority 3)
    const activeOccasion = getActiveScheduledOccasion(config.schedule, dateInput);
    if (activeOccasion && isValidTheme(activeOccasion.id)) {
        return {
            themeId: activeOccasion.id,
            source: activeOccasion.type === 'occasion' ? 'occasion' : 'seasonal',
            occasion: activeOccasion,
            isGlobalLocked: false
        };
    }

    // 4. User's saved personal theme
    if (isValidTheme(personalThemeId)) {
        return {
            themeId: personalThemeId,
            source: 'personal',
            occasion: null,
            isGlobalLocked: false
        };
    }

    // 5. Default website theme
    return {
        themeId: DEFAULT_THEME_ID,
        source: 'default',
        occasion: null,
        isGlobalLocked: false
    };
}

export function readCachedGlobalThemeConfig() {
    try {
        const raw = JSON.parse(localStorage.getItem(GLOBAL_THEME_CACHE_KEY) || 'null');
        if (raw && typeof raw === 'object') return normalizeGlobalThemeConfig(raw);
    } catch {
        // ignore storage errors
    }
    return createDefaultGlobalThemeConfig();
}

export function writeCachedGlobalThemeConfig(config) {
    try {
        localStorage.setItem(GLOBAL_THEME_CACHE_KEY, JSON.stringify(normalizeGlobalThemeConfig(config)));
    } catch {
        // ignore storage errors
    }
}

export function getGlobalStatusSummary(globalConfig, customThemes = {}, dateInput = new Date()) {
    const config = normalizeGlobalThemeConfig(globalConfig);
    const baghdad = getBaghdadDateParts(dateInput);
    const activeOccasion = getActiveScheduledOccasion(config.schedule, dateInput);
    const nextOccasion = getNextScheduledOccasion(config.schedule, dateInput);
    const resolved = resolveActiveTheme({ globalConfig: config, personalThemeId: null, customThemes, dateInput });
    return {
        mode: config.mode,
        isManualOverride: config.mode === 'manual' && Boolean(config.manualThemeId),
        manualThemeId: config.manualThemeId,
        activeOccasion,
        nextOccasion,
        baghdadDate: baghdad,
        globalThemeId: resolved.themeId,
        globalThemeSource: resolved.source,
        updatedAt: config.updatedAt,
        updatedBy: config.updatedBy
    };
}

/**
 * Computes milliseconds until next Baghdad midnight so open tabs
 * automatically switch when an occasion starts or ends.
 */
export function msUntilNextBaghdadMidnight(dateInput = new Date()) {
    const now = dateInput instanceof Date ? dateInput : new Date(dateInput);
    const parts = getBaghdadDateParts(now);
    // Asia/Baghdad is UTC+3 permanently
    const nextMidnightUtc = Date.UTC(parts.year, parts.month - 1, parts.day + 1) - 3 * 3600 * 1000;
    return Math.max(60000, nextMidnightUtc - now.getTime() + 2000);
}

// Expose read-only diagnostics on window for easy verification/testing
if (typeof window !== 'undefined') {
    window.RezaThemeEngine = {
        THEME_TIMEZONE,
        BUILTIN_THEMES,
        DEFAULT_OCCASION_SCHEDULE,
        getBaghdadDateParts,
        isDateInScheduleWindow,
        getActiveScheduledOccasion,
        getNextScheduledOccasion,
        resolveActiveTheme,
        getGlobalStatusSummary,
        formatOccasionDate,
        formatOccasionRange
    };
}
