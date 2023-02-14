import { BaseDTO } from '../dto/baseDTO.model';
import { CriteriaDetailsResponseDTO } from '../dto/criteriaDetailsResponseDTO.model';
import { PassFailCodesDTO } from '../dto/passFailCodesDTO.model';
import { GOperationStatusDTO } from '../dto/gOperationStatusDTO.model';
import { AmRecordAndDescriptionDTO } from '../dto/amRecordAndDescriptionDTO.model';
import { AmTypeDTO } from '../dto/amTypeDTO.model';
import { CaPwadmin } from '../domain/caPwadmin.model';
import { AmType } from '../domain/amType.model';
import { Correct } from '../domain/correct.model';
export interface SavedCriteriaListResponseDTO extends BaseDTO {
    criteriaDetailsResponseListDTO?: CriteriaDetailsResponseDTO[];
    passFailCodesListDTO?: PassFailCodesDTO[];
    gOperationStatusList?: GOperationStatusDTO[];
    employeeSkills?: string[];
    auditRecord?: AmRecordAndDescriptionDTO;
    auditSettings?: AmTypeDTO;
    caPwadmin?: CaPwadmin;
    amType?: AmType;
    caRecordsList?: Correct[];
}