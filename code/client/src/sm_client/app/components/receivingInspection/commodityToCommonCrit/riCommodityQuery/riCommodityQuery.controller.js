// LINT_TAG F618D91BBBE1CE2C5B7E4BB24D0DC8FF9E9314C2BD73ACA92620F80464C29B6E
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';

class RiCommodityQueryController extends CommodityToCommonRelation {
    constructor(riCommodityQueryService, dataService, $state, ricommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('riCommodityQuery', dataService, ricommoditytocommonrelationdomain, riCommodityQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.riCommodityQueryService = riCommodityQueryService;
        this.domain = ricommoditytocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.scope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
    }

    query() {
        let params = {
            "commDesc":     this.description,
            "commRefNum":   this.commodityCode ? this.commodityCode.toUpperCase() : this.commodityCode,
            "businessUnit": this.userData.businessUnit
        };
        this.riCommodityQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commCodeList);
                this.$state.go('app.ricommoditytocommonrelation.ricommoditycodelist');
            }
        });
    }

    clearFields() {
        this.description = "";
        this.commodityCode = "";
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this, false);
    }

    commodityFindFormGridClickOK(selectedRows) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0) {
            this.commodityCode = selectedRows[0].commRefNum;
        }
    }
}

export default RiCommodityQueryController;
