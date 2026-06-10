'use strict';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeDomain } from "../rskType.domain";
import { RskTypeService } from "../rskType.svc";
import { RskTypeCommonController } from '../rskTypeCommon.controller';
import { RskTypeVoidRevisionReassignmentService } from "./rskTypeVoidRevisionReassignment.svc";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'rsk-type-void-revision-reassignment',
	templateUrl: './rskTypeVoidRevisionReassignment.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class RskTypeVoidRevisionReassignmentComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    
    constructor(public rskTypeVoidRevisionReassignmentService: RskTypeVoidRevisionReassignmentService, 
        rskTypeDomain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeVoidRevisionReassignment", rskTypeDomain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    rvrsCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReverseComment = "F";
        this.dataModified();
    }

    reasCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReassignComment = "F";
        this.dataModified();
    }
}
