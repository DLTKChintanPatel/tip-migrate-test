import { BaseDTO } from '../dto/baseDTO.model';
export interface AmDeleteScheduledAuditRequestDTO extends BaseDTO {
    amsn?: number;
    businessUnit?: string;
    queryType?: string;
    conditions?: string;
    loginID?: string;
    loadOptions? : Map<string, string> | { [key: string]: string };
}