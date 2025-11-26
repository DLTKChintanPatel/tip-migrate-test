import { DomainBase } from '../domain/domainBase.model';
export interface MdPwadmin extends DomainBase {
     securityGroup?: string;
     businessUnit?: string;
     mdPwadminPk?: number;
     alwManageHostRouting?: string;
}
