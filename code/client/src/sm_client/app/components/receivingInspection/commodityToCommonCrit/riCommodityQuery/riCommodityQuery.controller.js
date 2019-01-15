// LINT_TAG 43E8D8FCFC6AFA9B632D725EA90FA2843B4AE642359806F8AE30EE0A80EB513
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
            commDesc: this.description,
            commRefNum: this.commodityCode ? this.commodityCode.toUpperCase(): this.commodityCode,
            businessUnit: this.userData.businessUnit
        }
        this.riCommodityQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.domain.clearCommodityToCommCritDomain();
                this.domain.setCommodityListForUI(data.commCodeList);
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
