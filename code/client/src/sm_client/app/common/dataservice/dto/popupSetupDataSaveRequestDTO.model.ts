import { GDllCodes } from '../domain/gDllCodes.model';
export interface PopupSetupDataSaveRequestDTO {
    gDllCodeRecord?: GDllCodes;
    isDeleting?: boolean;
    isNewRecord?: boolean;
    isReactivation?: boolean;
    allowNestedCodes?: string;
    previousDefaultGDllCodeRecord?: GDllCodes;
}