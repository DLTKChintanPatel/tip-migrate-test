// LINT_TAG 9DD7BB0AAEF34503BDC6D54B5488B401B69AC2BA6DDBB73D57B0FB6A72122B0A
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../amCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';

class AmCommodityQueryController extends CommodityToCommonRelation {
    constructor(amCommodityQueryService, dataService, $state, amcommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('amCommodityQuery', dataService, amcommoditytocommonrelationdomain, amCommodityQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.amCommodityQueryService = amCommodityQueryService;
        this.domain = amcommoditytocommonrelationdomain;
        this.usingChildren = false;
        this.userData = this.dataService.getUser().getUserData();
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.scope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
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
            "usingChildren":          this.usingChildren
        };
        this.amCommodityQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commodityCodeList);
                this.$state.go('app.amcommoditytocommonrelation.amcommoditycodelist');
            }
        });
    }

    clearFields() {
        this.description = "";
        this.commodityCode = "";
    }
}

export default AmCommodityQueryController;
