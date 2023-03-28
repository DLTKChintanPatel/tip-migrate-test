import { BaseDTO } from '../dto/baseDTO.model';
export interface ReprocessForAutomationRespDTO extends BaseDTO {
    automatedReceivers?: Map<string, string>;
    notAutomatedReceiver?: Map<string, string>;
}
