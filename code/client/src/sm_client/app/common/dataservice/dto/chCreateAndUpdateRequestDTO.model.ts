import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChIdentification } from '../domain/chIdentification.model';
import { ChProduct } from '../domain/chProduct.model';
import { ChComplaint } from '../domain/chComplaint.model';
import { ChSerialMaster } from '../domain/chSerialMaster.model';
export interface ChCreateAndUpdateRequestDTO extends ChBaseDTO {
    isChCreating?: boolean;
    isChUpdating?: boolean;
    isChDeleting?: boolean;
    isSerialized?: boolean;
    isLotControlled?: boolean;
    chRecord?: ChIdentification;
    userAcceptedAllWarnings?: boolean;
    chProducts?: ChProduct[];
    chComplaints?: ChComplaint[];
    serialMaster?: ChSerialMaster[];
    serialsAddedAfterCreation?: boolean;
}