export interface GVendorRequestDTO {
    vnumber?: string;
    vnumberList?: string[];
    businessUnit?: string;
    reportOption?: string;
    includeRatingHistory?: boolean;
    includeAllInOneReport?: boolean;
    smListJson?: string;
    siteCode?: string;
}
