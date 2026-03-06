import { OnInit, OnDestroy, Component, ChangeDetectionStrategy } from "@angular/core";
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
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskTypeVoidRevisionReassignmentComponent extends RskTypeCommonController implements OnInit, OnDestroy {

    constructor(readonly rskTypeVoidRevisionReassignmentService: RskTypeVoidRevisionReassignmentService,
        domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeVoidRevisionReassignment", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    rvrsCmntPrmptValueModified(): void {
        const currentRecord = this.domain.getCurrentSelectedRecord();
        const updatedRecord = {...currentRecord, forceReverseComment: "F"};
        this.domain.setCurrentSelectedRecord(updatedRecord);
        this.dataModified();
    }

    reasCmntPrmptValueModified(): void {
        const currentRecord = this.domain.getCurrentSelectedRecord();
        const updatedRecord = {...currentRecord, forceReassignComment: "F"};
        this.domain.setCurrentSelectedRecord(updatedRecord);
        this.dataModified();
    }
}
