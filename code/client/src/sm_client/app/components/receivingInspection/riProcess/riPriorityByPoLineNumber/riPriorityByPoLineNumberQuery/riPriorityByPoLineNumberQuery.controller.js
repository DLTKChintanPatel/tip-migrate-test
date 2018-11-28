// LINT_TAG CA1E6652C51F06D89F77C064E4C53580A20C10C44029D05BB82938441E0E1371
'use strict';
import $log from 'hlog';
import RiPriorityByPoLineNumberController from '../riPriorityByPoLineNumber.controller'

class RiPriorityByPoLineNumberQueryController extends RiPriorityByPoLineNumberController {
    constructor(riPriorityByPoLineNumberQueryService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPoLineNumberService, messageDialogBoxService) {
        super("riPriorityByPoLineNumberQuery", riPriorityByPoLineNumberService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPoLineNumberQueryService = riPriorityByPoLineNumberQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.query = {};
    }

    query(){
        $log.info( 'query' );
        let params = {
            poNumber: this.domain.query.poNumber,
            lineNumber: this.domain.query.lineNumber,
            inspPriority: this.domain.query.inspPriority,
            businessUnit: this.userData.businessUnit
        };
        this.riPriorityByPoLineNumberQueryService.getRiPriorityList( params )
            .then( data => {
                $log.info( 'riPriorityList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.riprioritybypolinenumber.riprioritybypolinenumberlist');
                }
            } );
    }
  
}

export default RiPriorityByPoLineNumberQueryController;
