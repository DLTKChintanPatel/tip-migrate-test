import { BaseRequestDTO } from "../dto/baseRequestDTO.model";

export interface NcTypeRequestDTO extends BaseRequestDTO {
    typeCode?: string;
    defectLocation?: string;
    typeRev?: number;
    businessUnit?: string;
    loginId?: string;
    ncQty?: number;
    allowDenyMap?: Map<any, any>;
    useDefToTypRel?: string;
    useDefectLocRel?: string;
    modLinkFrom?: string;
    typeSrClass?: string;
}