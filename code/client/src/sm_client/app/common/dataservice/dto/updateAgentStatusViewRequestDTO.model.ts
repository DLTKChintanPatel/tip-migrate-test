import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpdateAgentStatusViewRequestDTO extends BaseRequestDTO {
    agentStatusPk?: number;
    interfaceOptions?: string;
    agentOptions?: string;
    updateSchedule?: boolean;
    updateOptions?: boolean;
    updateVendorOptions?: boolean;
    oraVendorSupplierOnly?: string;
    oraPurchaseSupplierOnly?: string;
    oraDeleteSupplier?: string;
    currentBusinessUnit?: string;
    agentServer?: string;
    enableEmailAgent?: string;
}