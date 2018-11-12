// LINT_TAG CFB7EB2E3057C5A9739BC9E45D5D16D7F0012C438085DBD209AB2202852E0DAC
'use strict';
import $log from 'hlog';
import AuditTypeToCommonRelationController from '../amAuditTypeToCommonRelation.controller';

class AmAuditTypeQueryController extends AuditTypeToCommonRelationController {
    constructor(amAuditTypeQueryService, dataService, $state, amaudittypetocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('amAuditTypeQuery', dataService, amaudittypetocommonrelationdomain, amAuditTypeQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.amAuditTypeQueryService = amAuditTypeQueryService;
        this.domain = amaudittypetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isAuditTypeRelationActive = true
        if(!this.$state.previousState.name.includes("app.amaudittypetocommonrelation")) {
            this.domain.clearAuditTypeToCommCritDomain();
        }
        
        this.scope.$broadcast('STATE_LOADED', this);
    }

    query(){
        let params = {
            typeDesc: this.description,
            auditTypeCode: this.auditTypeCode ? this.auditTypeCode.toUpperCase(): this.auditTypeCode,
            businessUnit: this.userData.businessUnit
        }
        this.amAuditTypeQueryService.getAuditTypeViewList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#amAuditTypeQueryWarningModal').modal('show');
            }
            else{
                this.domain.clearAuditTypeToCommCritDomain();
                this.$state.go('app.amaudittypetocommonrelation.amaudittypelist');
                if (data.amTypes && data.amTypes.length) {
                    this.domain.setAuditTypeListForUI(data.amTypes);
                    this.domain.currentRecordIndex = 0;
                } else {
                    this.domain.setAuditTypeListForUI([]);
                }
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.auditTypeCode ="";
    }

}

export default AmAuditTypeQueryController;
