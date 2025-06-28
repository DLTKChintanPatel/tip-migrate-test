import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtToolCurrentlyInUseReportRequestDTO extends BaseRequestDTO {
    dateTakenFrom?: string;
    dateTakenTo?: string;
    toolNum?: string;
    stockRoomLocation?: string;
    employee?: string;
    shipperNumber?: string;
    dateDueFrom?: string;
    dateDueTo?: string;
    factoryCode?: string;
    workCenter?: string;
    siteCode?: string;
    supplier?: string;
    locationCode?: string;
    gtype?: string;
    stockRoom?: string;
    transaction?: string;
    groupByFactoryCode?: string;
    showQuery?: string;
    shipperDocFrom?: string;
    shipperDocTo?: string;
    isReportTypePDF?: boolean;
}