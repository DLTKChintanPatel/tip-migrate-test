// LINT_TAG D387E4DB098399AE4126802CEFADBC5D049B0F17AEA970B591DFCFBB2A940BC
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../amCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmCommodityQueryController extends CommodityToCommonRelation {
    constructor(amCommodityQueryService, dataService, $state, amcommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('amCommodityQuery', dataService, amcommoditytocommonrelationdomain, amCommodityQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.amCommodityQueryService = amCommodityQueryService;
        this.amcommoditytocommonrelationdomain = amcommoditytocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.amcommoditytocommonrelationdomain.isCommodityRelationActive = true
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
        this.amCommodityQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.amcommoditytocommonrelationdomain.cleanDomainForCommodityToCommonCrit();
                this.amcommoditytocommonrelationdomain.setCommodityListForUI(data.commodityCodeList);
                // this.amcommoditytocommonrelationdomain.setCommodityList({});
                this.$state.go('app.amcommoditytocommonrelation.amcommoditycodelist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.commodityCode ="";
    }

}

export default AmCommodityQueryController;
