import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TcmInventoryRequalification } from '../domain/tcmInventoryRequalification.model';
export interface TcmRequalificationRequestDTO extends BaseRequestDTO {
    requalificationRecord?: TcmInventoryRequalification;
    commentText?: string;
    commentUpdated?: boolean;
    checkUncured?: boolean;
    updateUncured?: boolean;
    newShelfLifeWipExpirationDate?: string;
    remainingRoomMinutesUpdate?: number;
    newInvnStatus?: string;
    attachmentGroup?: number;
    newRemainingContainerQty?: number;
    remainingContainerQtyUpdate?: number;
}