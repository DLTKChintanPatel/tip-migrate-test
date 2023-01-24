import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { AuditProcessCommonController } from "./auditProcessCommon.controller";
import { AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";

@Component({
    selector: 'audit-process',
    templateUrl: './auditProcess.html'
})
export class AuditProcessComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor(public auditProcessService: AuditProcessService, public domain: AuditProcessDomain, 
        public tipSharedService: TipSharedService) {
            super('auditProcess', auditProcessService, domain, tipSharedService);
    }
    
    ngOnInit(): void {
        throw new Error("Method not implemented.");
    }
    ngOnDestroy(): void {
        throw new Error("Method not implemented.");
    }
    ngAfterViewInit(): void {
        throw new Error("Method not implemented.");
    }
}