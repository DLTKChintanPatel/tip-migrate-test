// LINT_TAG 50AF50A3A09A66DE730A7EAE004417AD110F853DC039072CC9A3571C834082EE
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
        this.domain.queryData = {
            includeChild: false,
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            poNumber: this.domain.queryData.poNumber,
            poLineNumber: this.domain.queryData.poLineNumber,
            priority: this.domain.queryData.priority,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.queryData.includeChild
        };
        this.riPriorityByPoLineNumberQueryService.getRiPriorityByPoLineNumberList( params )
            .then( data => {
                $log.info( 'riPriorityByPoLineNumberList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityByPoLineNumberList.map(row => {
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
