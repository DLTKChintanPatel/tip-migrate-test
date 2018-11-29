// LINT_TAG FA991FC554691F0760360BD7A86C3FDDF3F56AF48F72A2E1C32E84E060DFAA5
'use strict';
import $log from 'hlog';
import RiClauseController from '../riClause.controller'

class RiClauseQueryController extends RiClauseController {
    constructor(riClauseQueryService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $location, $timeout, riClauseService, messageDialogBoxService) {
        super("riClauseQuery", riClauseService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riClauseQueryService = riClauseQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            clauseCode: this.domain.queryData.clauseCode,
            clauseDesc: this.domain.queryData.clauseDesc,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.riClauseQueryService.getRiClauseList( params )
            .then( data => {
                $log.info( 'riClauseList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.riClauseList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.riclause.riclauselist');
                }
            } );
    }
  
}

export default RiClauseQueryController;
