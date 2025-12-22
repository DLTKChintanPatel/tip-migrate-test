import { BaseDTO } from './baseDTO.model';

/**
 * Serial Data Transfer Object
 * Represents serial number information used across various inspection and manufacturing processes
 */
export interface SerialDTO extends BaseDTO {
    serialNumber?: string;
    serialId?: number;
    partNumber?: string;
    quantity?: number;
    lotNumber?: string;
    status?: string;
    [key: string]: any;  // Allow additional properties for flexibility
}
