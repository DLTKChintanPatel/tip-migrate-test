'use strict';

import { RouterModule, Router } from '@angular/router';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeDomain } from '../cmType.domain';
import { CmTypeService } from '../cmType.svc';
import { CmTypeRelationsService } from "./cmTypeRelations.svc";

@Component({
    selector: 'cm-type-relations',
    templateUrl: './cmTypeRelations.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class CmTypeRelationsComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    constructor(public cmTypeRelationsService: CmTypeRelationsService, CmTypeDomain: CmTypeDomain, CmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeRelations", CmTypeDomain, CmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
