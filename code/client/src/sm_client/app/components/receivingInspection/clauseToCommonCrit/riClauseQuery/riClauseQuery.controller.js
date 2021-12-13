// LINT_TAG 27E0A1B202235860F493303DA27B0C4E01564D84A9E1241B164D84FBAA81AB40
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
            "RStatus":                this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "queryLbu":               this.domain.usingChildren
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
        this.domain.queryData.active = true;
        this.domain.usingChildren = false;
    }
}

export default RiClauseQueryController;
