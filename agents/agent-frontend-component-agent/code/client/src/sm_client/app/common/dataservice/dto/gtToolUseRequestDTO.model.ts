import { BaseRequestDTO } from '../dto/baseRequestDTO.model';

export interface GtToolUseRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    gtype?: string;
    toolNumStatus?: string;
    outEmployee?: string;
    inEmployee?: string;
    outDate?: Date;
    inDate?: Date;
    dueDate?: Date;
    toolUseInMtsn?: number;
    toolUseOutMtsn?: number;
    workOrder?: string;
    outQty?: number;
    outLocation?: string;
    inLocation?: string;
    outStockRoom?: string;
    inStockRoom?: string;
    project?: string;
    deptNum?: string;
    toolUseSn?: number;
    issuedToLocation?: string;
    toolUseGroup?: number;
    businessUnit?: string;
    parentToolNum?: string;
    factoryCode?: string;
    workCenter?: string;
    programCode?: string;
    contract?: string;
    gtStatusCode?: string;
    isNew?: Boolean;
}