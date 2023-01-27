import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { AuditIdentificationService } from "./auditIdentification.service";
import { AuditProcessDomain } from "../auditProcess.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditProcessService } from "../auditProcess.service";

@Component({
    selector: 'audit-identification',
    templateUrl: './auditIdentification.html'
})
export class AuditIdentificationComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    constructor(private auditIdentificationService: AuditIdentificationService, 
            public auditProcessService: AuditProcessService,
            public domain: AuditProcessDomain,
            public tipSharedService: TipSharedService) {
        super('auditIdentification', auditProcessService, domain, tipSharedService);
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