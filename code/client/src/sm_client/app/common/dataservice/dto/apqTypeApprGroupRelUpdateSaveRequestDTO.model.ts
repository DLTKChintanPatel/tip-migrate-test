import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqTypeApprGroupRelDTO } from '../dto/apqTypeApprGroupRelDTO.model';

export interface ApqTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    apqTypeApprGroupRelRecord?: ApqTypeApprGroupRelDTO;
}
