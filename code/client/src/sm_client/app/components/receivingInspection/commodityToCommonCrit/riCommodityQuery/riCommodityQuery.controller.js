// LINT_TAG 70A31C83C6F8CD7D21E290A5596FB38D2F98E23DD92305376BEED96C03AD0627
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
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.scope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
    }

    query() {
        if (this.commodityCode) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.commodityCode);
        }
        let params = {
            "commDesc":     this.description,
            "commRefNum":   this.commodityCode ? this.commodityCode.toUpperCase() : this.commodityCode,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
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
        this.domain.usingChildren = false;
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
