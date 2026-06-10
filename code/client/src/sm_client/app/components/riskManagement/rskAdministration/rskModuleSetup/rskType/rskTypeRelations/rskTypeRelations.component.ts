import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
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
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class RskTypeRelationsComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    constructor(public rskTypeRelationsService: RskTypeRelationsService, RskTypeDomain: RskTypeDomain, RskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelations", RskTypeDomain, RskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
