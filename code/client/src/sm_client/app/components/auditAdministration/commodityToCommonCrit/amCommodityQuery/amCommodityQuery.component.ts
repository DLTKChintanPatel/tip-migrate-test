'use strict';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AmCommodityToCommoncritCommonController } from "../amCommdityToCommonCritCommon.controller";
import { AmCommodityToCommonRealtionDomain } from "../amCommodityToCommonRelation.domain";
import { AmCommodityQueryService } from "./amCommodityQuery.service";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'am-commodity-query',
    templateUrl: './amCommodityQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class AmCommodityQuery extends AmCommodityToCommoncritCommonController implements OnInit, OnDestroy {
    amCommodityQueryService: AmCommodityQueryService;
    commodityCode: string;
    commodityCodeMRUValues: string[];
    description: string;
    domain: AmCommodityToCommonRealtionDomain;

    constructor(
        amCommodityQueryService: AmCommodityQueryService,
        domain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super('amCommodityQuery', domain, tipSharedService, router);

        this.amCommodityQueryService = amCommodityQueryService;
        this.domain = domain;
    }
    ngOnInit(): void {
        super.onInit();
        
        this.commodityCodeMRUValues = this.amCommodityQueryService.getCommodityCodeMRUList();
        this.domain.dispatchEvent('STATE_LOADED');
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    query() {
        if (this.commodityCode) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.commodityCode);
        }
        let params = {
            "description":            this.description,
            "commodityCode":          this.commodityCode ? this.commodityCode.toUpperCase() : this.commodityCode,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "usingChildren":          this.domain.usingChildren
        };
        this.amCommodityQueryService.getCommodityListForCommToCommonRel(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessage');
            } else {
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commodityCodeList);
                this.domain.currentCommodityCodeData = this.domain.getCommodityListForUI()[0];
                this.navToList();
            }
        });
    }

    clearFields() {
        this.description = "";
        this.commodityCode = "";
        this.domain.usingChildren = false;
    }
}
