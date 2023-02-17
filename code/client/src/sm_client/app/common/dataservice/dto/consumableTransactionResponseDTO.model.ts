import { BaseDTO } from '../dto/baseDTO.model';

export interface ConsumableTransactionResponsetDTO extends BaseDTO {
    fails?: Map<String, String>;
}