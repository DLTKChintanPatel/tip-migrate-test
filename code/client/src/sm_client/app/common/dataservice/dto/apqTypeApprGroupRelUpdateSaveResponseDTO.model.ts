import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeApprGroupRelDTO } from '../dto/apqTypeApprGroupRelDTO.model';

export interface ApqTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    apqTypeApprGroupRelRecord?: ApqTypeApprGroupRelDTO;
}
