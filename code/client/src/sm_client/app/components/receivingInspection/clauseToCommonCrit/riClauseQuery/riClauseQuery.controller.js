// LINT_TAG 6589608FF4DE98DEECA6B217C4730E803F0BC360FC685AA7A325AF4470F2F6CD
'use strict';
import $log from 'hlog';
import ClauseToCommonRelation from '../riClauseToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';

class RiClauseQueryController extends ClauseToCommonRelation {
    constructor(riClauseQueryService, dataService, $state, riclausetocommonrelationdomain, $stateParams, $q, $scope) {
        super('riClauseQuery', dataService, riclausetocommonrelationdomain, riClauseQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.riClauseQueryService = riClauseQueryService;
        this.domain = riclausetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.scope.$broadcast('STATE_LOADED', this);
        $("#processCode").val("");
        $("#procCodeDesc").val("");
    }

    query() {
        let params = {
            "clauseDesc":             this.clauseDesc,
            "clauseCode":             this.clauseCode ? this.clauseCode.toUpperCase() : this.clauseCode,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        };
        this.riClauseQueryService.listClauseCodes(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.domain.clearClauseToCommCritDomain();
                this.domain.setClauseListForUI(data.clauseCodeList);
                this.$state.go('app.riclausetocommonrelation.riclauseidlist');
            }
        });
    }

    clearFields() {
        this.description = "";
        this.clauseCode = "";
        this.clauseDesc = "";
    }
}

export default RiClauseQueryController;
