import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecordListDTO } from '../dto/riRecordListDTO.model';
import { RiPwadmin } from '../domain/riPwadmin.model';
import { RiSetup } from '../domain/riSetup.model';
export interface SiListResponseDTO extends BaseDTO {
    siRecords?: RiRecordListDTO[];
    riPwadmin?: RiPwadmin;
    riSetup?: RiSetup;
}