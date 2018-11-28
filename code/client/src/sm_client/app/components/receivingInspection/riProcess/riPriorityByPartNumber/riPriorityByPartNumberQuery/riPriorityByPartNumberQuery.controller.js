// LINT_TAG 7D08D85448CF1904C725F48CFE6CD2BC18A679556D727CCAA75E85FD11EAEDF2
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
        this.domain.query = {};
    }

    query(){
        $log.info( 'query' );
        let params = {
            partNumber: this.domain.query.partNumber,
            inspPriority: this.domain.query.inspPriority,
            businessUnit: this.userData.businessUnit
        };
        this.riPriorityByPartNumberQueryService.getRiPriorityList( params )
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
