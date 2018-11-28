// LINT_TAG 72F023D38C546BAE477187473BBA24F8AD7B222FAF5D8A8119C1D6FB574E5E07
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller'
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';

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
                    this.$state.go('app.riprioritybypartnumber.riprioritybypartnumberlist');
                }
            } );
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element('#partNumberQuery').modal('hide');
        if ( rows && rows.length > 0 ) {
            this.domain.query.partNumber = rows[0].partNumber;
        }
    }

    openPartNumberFindForm () {
        angular.element('#partNumberQuery').modal('show')
        openPartNumberFindForm(this, false);
    }
  
}

export default RiPriorityByPartNumberQueryController;
