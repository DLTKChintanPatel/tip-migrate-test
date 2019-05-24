// LINT_TAG 2557A4559ED358FDF426CB9AEC800402EBC5DC83526C5953D75B0BEFBA0E1E6A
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
