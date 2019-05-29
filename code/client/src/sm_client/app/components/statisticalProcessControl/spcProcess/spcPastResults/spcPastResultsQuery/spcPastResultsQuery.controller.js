// LINT_TAG 1F44BE02ED98556D6B8F6A6BDD3C4FF5CBDA382577F3ABAE570C4C8A48F1651A
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openMachineCodeFindForm } from '../../../../common/machineCodeFindForm/machineCodeFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class SpcPastResultsQueryController extends SpcPastResultsController {
    constructor(spcPastResultsQueryService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super("spcPastResultsQuery", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsQueryService = spcPastResultsQueryService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
            "active": true
        };
    }

    query() {
        $log.info( 'query' );
        let params = angular.copy(this.domain.query);
        params.businessUnit = this.userData.businessUnit;
        params.sessionDate = params.sessionDate ? this.dateToFrmtDate(params.sessionDate) : null;
        this.spcPastResultsQueryService.listSpcSubgroups(params).then(data => {
            $log.info('spcPastResultList: ', data);
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.spcPastResultsQueryService.listSpcPoints(params).then(pointsData => {
                    if (pointsData.message) {
                        let warningMessage = this.vari[0][pointsData.message] ? this.vari[0][pointsData.message] : pointsData.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.gridData = data.spcSubgroupList;
                        this.domain.originalData = angular.copy(data.spcSubgroupList);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.domain.sessionAvailable = false;
                        this.domain.points = pointsData.spcPointList;
                        this.domain.createMapSource();
                        this.$state.go('app.statisticalprocesscontrol.spcpastresults.spcpastresultslist');
                    }
                });
            }
        });
    }

    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        if (selectedRow) {
            this.domain.query.workOrder = selectedRow.workOrder;
        }
    }

    openReceiverFindForm () {
        angular.element('#receiverQuery').modal('show');
        openReceiverFindForm( this );
    }

    receiverFindFormGridClickOK(selectedRows) {
        angular.element('#receiverQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].receiverNum) {
            this.domain.query.receiverNum = selectedRows[0].receiverNum;
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].partNumber) {
            this.domain.query.partNumber = selectedRows[0].partNumber;
            this.domain.query.partRevision = selectedRows[0].partRevision;
        }
    }

    openOperationFindForm () {
        let opFindParams = {};
        opFindParams.appliesTo = [ 'APPLIES_TO_SPC' ];
        angular.element('#OperationFind').modal('show');
        openOperationFindForm(this, opFindParams);
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].operationCode) {
            this.domain.query.operationCode = selectedRow[0].operationCode;
        }
    }

    openMachineCodeFindForm() {
        angular.element('#machineQuery').modal('show');
        this.timeout(() => {
            openMachineCodeFindForm(this, false);
        }, 100);
    }

    machineCodeFindFormGridClickOK(selectedRows) {
        angular.element('#machineQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].machine) {
            this.domain.query.machine = selectedRows[0].machine;
        }
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.domain.query.employee = selectedRows[0].loginId;
        }
    }
}

export default SpcPastResultsQueryController;