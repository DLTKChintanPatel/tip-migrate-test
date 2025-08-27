'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeDomain } from "../rskType.domain";
import { RskTypeService } from "../rskType.svc";
import { RskTypeCommonController } from "../rskTypeCommon.controller";
import { RskTypeIntegrationService } from "./rskTypeIntegration.svc";

@Component({
    selector: 'rsk-type-integration',
	templateUrl: './rskTypeIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class RskTypeIntegrationComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    nmpOptions: { id: string; name: string; }[];
    
    constructor(public rskTypeIntegrationService: RskTypeIntegrationService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super("rskTypeIntegration", domain, rskTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
