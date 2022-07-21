export interface CaListEscalationRequestDTO {
    caType?: string[];
    canumber?: string;
    nextEscDate?: string;
    selectedNcStatus?: string[];
    selectedCaType?: string[];
    businessUnit?: string;
    supplierSiteCodeMap?: Map<string, Set<string>>;
}