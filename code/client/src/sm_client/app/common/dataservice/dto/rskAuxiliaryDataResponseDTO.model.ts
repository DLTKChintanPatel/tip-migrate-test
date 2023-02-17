import { BaseDTO } from '../dto/baseDTO.model';
import { RskPwadmin } from '../domain/rskPwadmin.model';
import { GCategory } from '../domain/gCategory.model';
export interface RskAuxiliaryDataResponseDTO extends BaseDTO {
    rskPwadmin?: RskPwadmin;
    categoryList?: GCategory[];
}