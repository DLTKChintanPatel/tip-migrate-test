import { DomainBase } from '../domain/domainBase.model';
export interface GAgentOverwriteSettings extends DomainBase {
    gagentOverwriteSettingsPk?: number;
    agent?: string;
    agentObject?: string;
    keyField?: string;
    keyValue?: string;
    overwriteField?: string;
    overwriteSetting?: number;
    businessUnit?: string;
}