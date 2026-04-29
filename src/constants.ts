export const PLATFORM = "3";
export const VNAME = "1.2.0";
export const APP_CODE = "6eb76d4e13aa36e6";

export const URLS = {
    GRANT: "https://as.gryphline.com/user/oauth2/v2/grant",
    GENERATE_CRED: "https://zonai.skport.com/web/v1/user/auth/generate_cred_by_code",
    REFRESH_TOKEN: "https://zonai.skport.com/web/v1/auth/refresh",
    BINDING: "https://zonai.skport.com/api/v1/game/player/binding",
    ATTENDANCE: "https://zonai.skport.com/web/v1/game/endfield/attendance",
};

export const BASE_HEADERS: Record<string, string> = {
    "Accept": "*/*",
    "Accept-Encoding": "gzip, deflate, br, zstd",
    "Content-Type": "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:147.0) Gecko/20100101 Firefox/147.0",
    "Referer": "https://game.skport.com/",
    "Origin": "https://game.skport.com",
    "Sec-Fetch-Dest": "empty",
    "Sec-Fetch-Mode": "cors",
    "Sec-Fetch-Site": "same-site",
};
