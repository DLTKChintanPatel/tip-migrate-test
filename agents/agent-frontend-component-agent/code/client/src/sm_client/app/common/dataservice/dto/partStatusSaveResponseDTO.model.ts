import { SrPartNumberStatus } from '../domain/srPartNumberStatus.model';
export interface PartStatusSaveResponseDTO {
    isSuccess?: boolean;
    smRecord?: SrPartNumberStatus;
    message?: string;
}