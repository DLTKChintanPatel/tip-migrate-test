// LINT_TAG 20047C60ADF6E39BA27E60372FF184BD19983056E602DDA230EF5855E375625E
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
