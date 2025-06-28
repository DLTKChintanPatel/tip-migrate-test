import { BaseDTO } from './baseDTO.model';
import { ApqTypeApprGroupRelDTO } from './apqTypeApprGroupRelDTO.model';

export interface ApqTypeApprGroupRelListResponseDTO extends BaseDTO {
    apqTypeApprGroupRelList?: ApqTypeApprGroupRelDTO[];
}
