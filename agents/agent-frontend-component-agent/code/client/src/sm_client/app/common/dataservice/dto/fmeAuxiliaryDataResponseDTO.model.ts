import { BaseDTO } from '../dto/baseDTO.model';
import { FmePwadmin } from '../domain/fmePwadmin.model';
import { GCategory } from '../domain/gCategory.model';
export interface FmeAuxiliaryDataResponseDTO extends BaseDTO {
    fmePwadmin?: FmePwadmin;
    categoryList?: GCategory[];
}