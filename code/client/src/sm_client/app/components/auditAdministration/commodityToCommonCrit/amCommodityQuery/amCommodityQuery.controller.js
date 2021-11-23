// LINT_TAG AE1286E70984368D443312FDD2022D406E505789AC3D43D61083765F665EEF7F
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
        this.scope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
    }

    query() {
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
