// LINT_TAG 757D74EC97E7D8241C951F9BC0A8D11A84B37C1B81B651FEEF457CD6A64CAC1F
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
    }
}

export default RiClauseQueryController;
