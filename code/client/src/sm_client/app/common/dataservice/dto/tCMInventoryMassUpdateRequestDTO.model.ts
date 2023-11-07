import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMInventoryMassUpdateRequestDTO extends BaseRequestDTO {
    newInvnStatus?: string;
    massComments?: string;
    attachmentGroup?: number;
    inverntoryList?: string[];
    inverntoryPkList?: number[];
    newShelfLifeExpirationDate?: string;
    newRemainingRoomMinutes?: number;
    newShelfLifeWipExpirationDate?: string;
    remainingRoomMinutesUpdate?: number;
    massUpdateType?: string;
    commentUpdated?: boolean;
    preReleaseNumber?: string;
    clearPreReleaseNumber?: string;
    shelfLifeCalcDateType?: string;
    manufactureDate?: string;
    newRemainingContainerQty?: number;
    remainingContainerQtyUpdate?: number;
}