import { GBusinessUnit } from '../domain/gBusinessUnit.model';
export interface GBusinessUnitResponseDTO {
    isSuccess?: boolean;
    buRecord?: GBusinessUnit;
    message?: string;
}