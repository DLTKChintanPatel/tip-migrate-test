// LINT_TAG 7EF00213BFCA9394839A6EE9A484D897DD0B89F465046AA09513AB2D229BB426
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';

class RiPriorityByPartNumberQueryController extends RiPriorityByPartNumberController {
    constructor(riPriorityByPartNumberQueryService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super("riPriorityByPartNumberQuery", riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPartNumberQueryService = riPriorityByPartNumberQueryService;
        this.parentScope = $scope.$parent.$parent;
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {};
    }

    query() {
        $log.info( 'query' );
        let params = {
            "partNumber":         this.domain.query.partNumber,
            "inspPriority":       this.domain.query.inspPriority,
            "businessUnit":       this.userData.businessUnit,
            "onlyWithPartNumber": true
        };
        this.updateMRUs();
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

    updateMRUs () {
        if (this.domain.query.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.partNumber);
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element('#partNumberQuery').modal('hide');
        if ( rows && rows.length > 0 ) {
            this.domain.query.partNumber = rows[0].partNumber;
        }
    }

    openPartNumberFindForm () {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, false);
        }, 0);
    }
}

export default RiPriorityByPartNumberQueryController;
