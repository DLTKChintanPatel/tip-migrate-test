// LINT_TAG D625FE7FAE7376174D599CA2456AF5B0C6C4A614AE6F45972907D1E63FA7982A
'use strict';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeDomain } from '../cmType.domain';
import { CmTypeService } from '../cmType.svc';
import { CmTypeRelationsService } from "./cmTypeRelations.svc";

@Component({
    selector: 'cm-type-relations',
    templateUrl: './cmTypeRelations.html',
    standalone: false
})
export class CmTypeRelationsComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    constructor(public cmTypeRelationsService: CmTypeRelationsService, CmTypeDomain: CmTypeDomain, CmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeRelations", CmTypeDomain, CmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
