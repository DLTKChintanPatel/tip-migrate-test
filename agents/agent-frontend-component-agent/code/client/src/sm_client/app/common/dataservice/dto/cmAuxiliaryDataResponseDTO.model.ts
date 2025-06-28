import { BaseDTO } from '../dto/baseDTO.model';
import { CmPwadmin } from '../domain/cmPwadmin.model';
import { GCategory } from '../domain/gCategory.model';
import { CmChangeDisposition } from '../domain/cmChangeDisposition.model';
import { CmChangeClassification } from '../domain/cmChangeClassification.model';
import { CmChangePriority } from '../domain/cmChangePriority.model';
export interface CmAuxiliaryDataResponseDTO extends BaseDTO {
    cmPwadmin?: CmPwadmin;
    categoryList?: GCategory[];
    changeDispositionList?: CmChangeDisposition[];
    changeClassificationList?: CmChangeClassification[];
    changePriorityList?: CmChangePriority[];
}