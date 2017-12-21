'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmProcessQueryController extends AuditAdministrationController {
    constructor(amProcessQueryService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amProcessQuery', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.amProcessQueryService = amProcessQueryService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.auditadministrationdomain.clearScreenFlags();
        this.auditadministrationdomain.isProcessRelationActive = true
        // this.auditadministrationdomain.cleanOtherStateDomainCommodityToCommonCrit();
        this.scope.$broadcast('STATE_LOADED', this);
        $("#commodityCode").val("");
        $("#commCodeDesc").val("");

    }

    query(){
        let params = {
            description: this.description,
            processCode: this.processCode ? this.processCode.toUpperCase() : this.processCode,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.amProcessQueryService.getProcessListForCommToCommonRel(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.auditadministrationdomain.cleanDomainForProcessToCommonCrit();
                this.auditadministrationdomain.setProcessListForUI(data.processCodeList);
                // this.auditadministrationdomain.setCommodityList({});
                this.$state.go('app.auditadministration.amprocesscodelist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.processCode ="";
    }

}

export default AmProcessQueryController;
