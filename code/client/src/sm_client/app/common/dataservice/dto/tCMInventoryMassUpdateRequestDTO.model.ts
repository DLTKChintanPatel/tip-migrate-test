import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMInventoryMassUpdateRequestDTO extends BaseRequestDTO {
    newInvnStatus?: string;
    massComments?: string;
    attachmentGroup?: number;
    inverntoryList?: string[];
    inverntoryPkList?: number[];
    newShelfLifeExpirationDate?: string;
    newStorageLifeExpirationDate?: string;
    newRemainingRoomMinutes?: number;
    newRemainingHandlingLifeMinutes: number;
    newShelfLifeWipExpirationDate?: string;
    remainingRoomMinutesUpdate?: number;
    remainingHandlingLifeMinutesUpdate?: number;
    massUpdateType?: string;
    commentUpdated?: boolean;
    preReleaseNumber?: string;
    clearPreReleaseNumber?: string;
}