import { RequestDTO } from '../dto/requestDTO.model';
import { RiSetup } from '../domain/riSetup.model';
export interface RISetupRequestDTO extends RequestDTO {
    riSetup?: RiSetup;
    commentsText?: string;
    commentsChanged?: boolean;
    pageHeaderText?: string;
    pageHeaderChanged?: boolean;
    pageFooterText?: string;
    pageFooterChanged?: boolean;
    screenName?: string;
    layoutObject?: string;
}