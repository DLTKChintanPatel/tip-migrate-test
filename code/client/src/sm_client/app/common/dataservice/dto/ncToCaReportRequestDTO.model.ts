import { BaseInterface } from '../domain/baseInterface.model';
import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcToCaReportRequestDTO extends BaseRequestDTO,BaseInterface {
    ncNumber?: string;
    ncLocation?: string;
    ncPn?: string;
    processCode?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
}