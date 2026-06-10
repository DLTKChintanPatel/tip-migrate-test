import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeCommonController } from "../rskTypeCommon.controller";
import { RskTypeDomain } from '../rskType.domain';
import { RskTypeService } from '../rskType.svc';
import { RskTypeRelationsService } from "./rskTypeRelations.svc";

@Component({
    selector: 'rsk-type-relations',
    templateUrl: './rskTypeRelations.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
})
export class RskTypeRelationsComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    constructor(readonly rskTypeRelationsService: RskTypeRelationsService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelations", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
