// LINT_TAG 51B825CE932BD92939180B4A7C6FB1F5CA1EC5C4837B5D958FD51A1E20304C6F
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
        // this.domain.clearScreenFlags();
        this.domain.isAuditTypeRelationActive = true
        this.domain.clearAuditTypeToCommCritDomain();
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
                this.domain.clearAuditTypeToCommCritDomain();
                this.domain.setAuditTypeListForUI(data.amTypes);
                this.$state.go('app.amaudittypetocommonrelation.amaudittypelist');
            }
        })
    }
    
    clearFields(){
        this.description = "";
        this.auditTypeCode ="";
    }

}

export default AmAuditTypeQueryController;
