'use strict';

import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { AmCommodityToCommoncritCommonController } from "../amCommdityToCommonCritCommon.controller";
import { AmCommodityToCommonRealtionDomain } from "../amCommodityToCommonRelation.domain";
import { AmCommodityQueryService } from "./amCommodityQuery.service";

@Component({
    selector: 'am-commodity-query',
    templateUrl: './amCommodityQuery.html'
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
        tipSharedService: TipSharedService
    ) {
        super('amCommodityQuery', domain, tipSharedService);

        this.amCommodityQueryService = amCommodityQueryService;
        this.domain = domain;
    }
    ngOnInit(): void {
        super.onInit();
        
        this.commodityCodeMRUValues = this.amCommodityQueryService.getCommodityCodeMRUList();
        this.domain.dispatchEvent('STATE_LOADED');
        // $("#processCode").val("");
        // $("#procCodeDesc").val("");
        // this.domain.currentCommodityCodeData.commDesc = "";
        // this.domain.currentCommodityCodeData.commRefNum = "";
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
