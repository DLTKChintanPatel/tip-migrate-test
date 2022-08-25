import { BaseDTO } from '../dto/baseDTO.model';
import { GDllForms } from '../domain/gDllForms.model';
export interface GDllFormsResponseDTO extends BaseDTO {
    gDllFormsList?: GDllForms[];
}