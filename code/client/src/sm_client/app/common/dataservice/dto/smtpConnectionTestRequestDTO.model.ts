import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SmtpConnectionTestRequestDTO extends BaseRequestDTO {
    smtpServer?: string;
    smtpPort?: number;
    smtpUsername?: string;
    smtpPassword?: string;
    smtpUserAuth?: boolean;
    smtpUseTls?: boolean;
    // OAuth fields — sent only when AuthMethod is 'OAUTH'
    oauthProvider?: string;
    oauthClientId?: string;
    oauthClientSecret?: string; // plain text from UI; encrypted server-side
    oauthTenantId?: string;
}