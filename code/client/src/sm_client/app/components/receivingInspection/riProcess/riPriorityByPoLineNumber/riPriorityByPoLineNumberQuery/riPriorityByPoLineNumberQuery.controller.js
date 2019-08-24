// LINT_TAG 985027C4E72F6BE9E24E1C70EF4876C1B947DFD91324B5F599140AE572A92E1B
'use strict';
import $log from 'hlog';
import RiPriorityByPoLineNumberController from '../riPriorityByPoLineNumber.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';

class RiPriorityByPoLineNumberQueryController extends RiPriorityByPoLineNumberController {
    constructor(riPriorityByPoLineNumberQueryService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPoLineNumberService, messageDialogBoxService) {
        super("riPriorityByPoLineNumberQuery", riPriorityByPoLineNumberService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPoLineNumberQueryService = riPriorityByPoLineNumberQueryService;
        this.parentScope = $scope.$parent.$parent;
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {};
    }

    query() {
        $log.info( 'query' );
        this.updateMRUs();
        let params = {
            "poNumber":             this.domain.query.poNumber,
            "lineNumber":           this.domain.query.lineNumber,
            "inspPriority":         this.domain.query.inspPriority,
            "businessUnit":         this.userData.businessUnit,
            "onlyWithPoLineNumber": true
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

    updateMRUs () {
        if (this.domain.query.poNumber) {
            this.dataService.addMRUEntry('poNumberMRU', this.domain.query.poNumber);
        }
    }

    openPoNumberFindForm () {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => {
            angular.element( '#poNumberQuery' ).modal( 'show' );
            openPoNumberFindForm( this );
        }, 0);
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].poNumber) {
            this.domain.query.poNumber = selectedRow[0].poNumber;
        }
    }
}

export default RiPriorityByPoLineNumberQueryController;
