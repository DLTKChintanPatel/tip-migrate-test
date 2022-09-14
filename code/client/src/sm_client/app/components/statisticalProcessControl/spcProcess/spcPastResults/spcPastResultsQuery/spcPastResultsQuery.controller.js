// LINT_TAG 59C662251C5D8686D8CB92877D1C48018107D4A8C4182365DA0F513539CE8DA0
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openMachineCodeFindForm } from '../../../../common/machineCodeFindForm/machineCodeFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkCenterFindForm }  from '../../../../common/workCenterFindForm/workCenterFindForm.controller';

class SpcPastResultsQueryController extends SpcPastResultsController {
    constructor(spcPastResultsQueryService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super("spcPastResultsQuery", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsQueryService = spcPastResultsQueryService;
        this.parentScope = $scope.$parent.$parent;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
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
        if (this.domain.query.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.query.workOrder);
        }
        if (this.domain.query.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.partNumber);
        }
        if (this.domain.query.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.query.workCenter);
        }
        let params = angular.copy(this.domain.query);
        params.businessUnit = this.userData.businessUnit;
        params.sessionDate = params.sessionDate ? this.dateToFrmtDate(params.sessionDate) : null;
        this.spcPastResultsQueryService.listSpcSubgroups(params).then(data => {
            $log.info('spcPastResultList: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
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

    receiverFindFormGridClickOK(selectedRow) {
        angular.element('#receiverQuery').modal('hide');
        if (selectedRow && selectedRow.receiverNum) {
            this.domain.query.receiverNum = selectedRow.receiverNum;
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

    openWorkCenterFindForm() {
        angular.element('#workCenterFormQuery').modal('show');
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(selectedRow) {
        angular.element('#workCenterFormQuery').modal('hide');
        if (selectedRow) {
            this.domain.query.workCenter = selectedRow[0].workCenter;
        }
    }
}

export default SpcPastResultsQueryController;
