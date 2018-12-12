// LINT_TAG A35DC60A03499319A7038FD9B4F77B64FB1846FF1D0441FBC8421DF5E873A6DC
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller'
import {openWorkOrderFindForm} from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import {openReceiverFindForm} from '../../../../common/receiverFindForm/receiverFindForm.controller';
import {openPartNumberFindForm} from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import {openOperationFindForm} from '../../../../common/operationFindForm/operationFindForm.controller';

class SpcPastResultsQueryController extends SpcPastResultsController {
    constructor(spcPastResultsQueryService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super("spcPastResultsQuery", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsQueryService = spcPastResultsQueryService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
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
            RStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.spcPastResultsQueryService.getPastResultsList( params )
            .then( data => {
                $log.info( 'spcPastResultList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.gridData = data.pastResultList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.statisticalprocesscontrol.spcpastresults.spcpastresultslist');
                }
            } );
    }
    
    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        if(selectedRow) {
            this.domain.queryData.spcSession = selectedRow.workOrder;
        }
    }

    openReceiverFindForm () {
        angular.element('#receiverQuery').modal('show');
        openReceiverFindForm( this );
    }

    receiverFindFormGridClickOK(selectedRows) {
        angular.element('#receiverQuery').modal('hide');
        if(selectedRows && selectedRows[0] && selectedRows[0].receiverNum) {
            this.domain.queryData.spcSession = selectedRows[0].receiverNum;
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRowa) {
        angular.element('#partNumberQuery').modal('hide');
        if(selectedRowa && selectedRowa[0].partNumber){
            this.domain.queryData.spcSession = selectedRowa[0].partNumber;
        }
    }

    openOperationFindForm () {
        let opFindParams = {};
        opFindParams.appliesTo = ['APPLIES_TO_SPC'];
        angular.element('#OperationFind').modal('show');
        openOperationFindForm(this, opFindParams);
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        if (selectedRow) {
            this.domain.queryData.spcSession = selectedRow[0].operationCode;
        }
    }
}

export default SpcPastResultsQueryController;