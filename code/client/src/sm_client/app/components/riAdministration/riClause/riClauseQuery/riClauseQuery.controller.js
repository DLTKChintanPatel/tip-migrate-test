// LINT_TAG 59CC0C8C371556DA0AB1BC230532395D5A6E4FF408510AF08E272E2E5C764F56
'use strict';
import $log from 'hlog';
import RiClauseController from '../riClause.controller';

class RiClauseQueryController extends RiClauseController {
    constructor(riClauseQueryService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $location, $timeout, riClauseService, messageDialogBoxService) {
        super("riClauseQuery", riClauseService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riClauseQueryService = riClauseQueryService;
        this.parentScope = $scope.$parent.$parent;

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query.active = true;
        this.domain.query.clauseCode = null;
        this.domain.query.clauseDesc = null;
        this.domain.usingChildren = false;
    }

    query() {
        $log.info( 'query' );
        let params = {
            "clauseCode":   this.domain.query.clauseCode ? this.domain.query.clauseCode.toUpperCase() : null,
            "clauseDesc":   this.domain.query.clauseDesc,
            "RStatus":      this.domain.query.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.riClauseQueryService.listClauseCodes( params )
            .then( data => {
                $log.info( 'riClauseList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.clauseCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.riclause.riclauselist');
                }
            } );
    }
}

export default RiClauseQueryController;
