// LINT_TAG 92962EBEAEB80FB1D7717559153DB87BD500495B112B30005C506B02B6B72407
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmAuditTypeQueryController extends AuditAdministrationController {
    constructor(amAuditTypeQueryService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amAuditTypeQuery', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.amAuditTypeQueryService = amAuditTypeQueryService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.auditadministrationdomain.clearScreenFlags();
        this.auditadministrationdomain.isAuditTypeRelationActive = true
        this.auditadministrationdomain.clearAuditTypeToCommCritDomain();
        this.scope.$broadcast('STATE_LOADED', this);
    }

    query(){
        let params = {
            description: this.description,
            auditTypeCode: this.auditTypeCode ? this.auditTypeCode.toUpperCase(): this.auditTypeCode,
            businessUnit: this.userData.businessUnit
        }
        this.amAuditTypeQueryService.getAuditTypeViewList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.auditadministrationdomain.clearAuditTypeToCommCritDomain();
                this.auditadministrationdomain.setAuditTypeListForUI(data.amTypes);
                this.$state.go('app.auditadministration.amaudittypelist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.auditTypeCode ="";
    }

}

export default AmAuditTypeQueryController;
