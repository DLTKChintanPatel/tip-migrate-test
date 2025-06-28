import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ImSetup } from '../domain/imSetup.model';
export interface SaveImSetupRequestDTO extends BaseRequestDTO {
    imSetup?: ImSetup;
    commentText?: string;
    commentsChanged?: boolean;
    locateCodeList?: string[];
}