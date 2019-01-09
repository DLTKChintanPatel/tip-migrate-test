// LINT_TAG 29E77CCF4822076871A55FE8489F476F3249BC44CE59049D3E429D139C1DC219
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riClauseToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class RiClauseQueryController extends CommodityToCommonRelation {
    constructor(riClauseQueryService, dataService, $state, riclausetocommonrelationdomain, $stateParams, $q, $scope) {
        super('riClauseQuery', dataService, riclausetocommonrelationdomain, riClauseQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.riClauseQueryService = riClauseQueryService;
        this.domain = riclausetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.scope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
    }

    query(){
        let params = {
            description: this.description,
            commodityCode: this.commodityCode ? this.commodityCode.toUpperCase(): this.commodityCode,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.riClauseQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commodityCodeList);
                this.$state.go('app.riclausetocommonrelation.riclauseidlist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.commodityCode ="";
    }

}

export default RiClauseQueryController;
