// LINT_TAG 7F616E506140F778EE2EA8863A2B41A74859743F4C540CFC9787CFAF7CA9D7E5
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
