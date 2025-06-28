import { BaseDTO } from '../dto/baseDTO.model';
import { GDllForms } from '../domain/gDllForms.model';
import { GDllCodeTypesDTO } from '../dto/gDllCodeTypesDTO.model';
import { GDllCodes } from '../domain/gDllCodes.model';
export interface PopupSetupResponseDTO extends BaseDTO {
    gDllForms?: GDllForms[];
    gDllCodeTypes?: GDllCodeTypesDTO[];
    gDllCodes?: GDllCodes[];
}