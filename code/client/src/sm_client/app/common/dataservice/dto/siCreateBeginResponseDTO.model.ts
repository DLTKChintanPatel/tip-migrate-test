import { BaseDTO } from '../dto/baseDTO.model';
import { RiSetup } from '../domain/riSetup.model';
import { GManufacturer } from '../domain/gManufacturer.model';
export interface SiCreateBeginResponseDTO extends BaseDTO {
    riSetup?: RiSetup;
    gManufacturer?: GManufacturer[];
}