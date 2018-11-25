// LINT_TAG 45AFA6759AF5221E821095E5C9977CD6948F3EBBE34B7F12B287BCFA0699DC2E
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller'

class RiPriorityByPartNumberQueryController extends RiPriorityByPartNumberController {
    constructor(riPriorityByPartNumberQueryService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super("riPriorityByPartNumberQuery", riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPartNumberQueryService = riPriorityByPartNumberQueryService;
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
            partNumber: this.domain.queryData.partNumber,
            priority: this.domain.queryData.priority,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.queryData.includeChild
        };
        this.riPriorityByPartNumberQueryService.getRiPriorityByPartNumberList( params )
            .then( data => {
                $log.info( 'riPriorityByPartNumberList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityByPartNumberList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.riprioritybypartnumber.riprioritybypartnumberlist');
                }
            } );
    }
  
}

export default RiPriorityByPartNumberQueryController;
