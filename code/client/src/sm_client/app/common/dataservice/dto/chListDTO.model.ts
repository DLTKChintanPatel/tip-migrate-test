import { ChIdentification } from '../domain/chIdentification.model';
import { CustomDataDTO } from '../dto/customDataDTO.model';
export interface ChListDTO extends ChIdentification {
    additionalFields?: CustomDataDTO[];
    isChViewOnly?: boolean;
    authorName?: string;
    assignedToName?: string;
    partNumber?: string;
    proprietary?: string;
    countryCode?: string;
    compositeKey?: string;
}