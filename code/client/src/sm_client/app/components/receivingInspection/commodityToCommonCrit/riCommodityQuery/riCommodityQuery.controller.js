// LINT_TAG F8184D718BE543F030183BEFB297A9FED739655B9CB839310180E5F182404EBE
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class RiCommodityQueryController extends CommodityToCommonRelation {
    constructor(riCommodityQueryService, dataService, $state, ricommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('riCommodityQuery', dataService, ricommoditytocommonrelationdomain, riCommodityQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.riCommodityQueryService = riCommodityQueryService;
        this.domain = ricommoditytocommonrelationdomain;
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
        this.riCommodityQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commodityCodeList);
                this.$state.go('app.ricommoditytocommonrelation.ricommoditycodelist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.commodityCode ="";
    }

}

export default RiCommodityQueryController;
