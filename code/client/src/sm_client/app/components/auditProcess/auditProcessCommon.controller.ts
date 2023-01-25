import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";

export class AuditProcessCommonController extends BaseComponentController {
    constructor(public name: string, 
        public auditProcessService: AuditProcessService,
        public domain: AuditProcessDomain,
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
}