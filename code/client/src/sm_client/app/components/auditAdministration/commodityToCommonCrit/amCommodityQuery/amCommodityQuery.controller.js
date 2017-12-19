'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmCommodityQueryController extends AuditAdministrationController {
    constructor(amCommodityQueryService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amCommodityQuery', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        super.activate();
        this.dataService = dataService;
        this.amCommodityQueryService = amCommodityQueryService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        
    }

    query(){
        let params = {
            description: this.description,
            commodityCode: this.commodityCode,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.amCommodityQueryService.getCommodityListForCommToCommonRel(params).then(data =>{
            if(data.message){
                
            }
            else{
                this.auditadministrationdomain.cleanDomainForCommodityToCommonCrit();
                this.auditadministrationdomain.setCommodityListForUI(data.commodityCodeList);
                // this.auditadministrationdomain.setCommodityList({});
                this.$state.go('app.auditadministration.amcommoditycodelist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.commodityCode ="";
    }

}

export default AmCommodityQueryController;
