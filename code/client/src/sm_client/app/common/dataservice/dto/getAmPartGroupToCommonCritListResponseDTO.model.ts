import { BaseDTO } from '../dto/baseDTO.model';
import { AmPgrpToCrit } from '../domain/amPgrpToCrit.model';
export interface GetAmPartGroupToCommonCritListResponseDTO extends BaseDTO {
    partGroupToCommonCritList?: AmPgrpToCrit[];
}