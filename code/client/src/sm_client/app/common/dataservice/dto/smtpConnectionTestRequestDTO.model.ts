import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SmtpConnectionTestRequestDTO extends BaseRequestDTO {
    smtpServer?: string;
    smtpPort?: number;
    smtpUsername?: string;
    smtpPassword?: string;
    smtpUserAuth?: boolean;
    smtpUseTls?: boolean;
    clientId?: string;
    clientSecret?: string;
    tenantId?: string;
}