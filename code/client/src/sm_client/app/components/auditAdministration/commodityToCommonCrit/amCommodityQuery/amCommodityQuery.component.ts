'use strict';

import { Component, OnInit, OnDestroy, Inject } from "@angular/core";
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

    constructor(
        amCommodityQueryService: AmCommodityQueryService,
        amCommodityToCommonCriteriaDomain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService,
        @Inject('$rootScope') rootScope: any
    ) {
        super('amCommodityQuery', amCommodityToCommonCriteriaDomain, tipSharedService);

        this.amCommodityQueryService = amCommodityQueryService;
        this.domain = amCommodityToCommonCriteriaDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.commodityCodeMRUValues = this.amCommodityQueryService.getCommodityCodeMRUList();
    }
    ngOnInit(): void {
        super.onInit();

        this.rootScope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    query() {
        if (this.commodityCode) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.commodityCode);
        }
        let params = {
            "description":            this.description,
            "commodityCode":          this.commodityCode ? this.commodityCode.toUpperCase() : this.commodityCode,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "usingChildren":          this.domain.usingChildren
        };
        this.amCommodityQueryService.getCommodityListForCommToCommonRel(params).toPromise().then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                showModal('#warningMessage');
            } else {
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commodityCodeList);
                this.uiRouter.stateService.go('app.amcommoditytocommonrelation.amcommoditycodelist');
            }
        });
    }

    clearFields() {
        this.description = "";
        this.commodityCode = "";
        this.domain.usingChildren = false;
    }
}
