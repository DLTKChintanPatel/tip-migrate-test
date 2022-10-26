// LINT_TAG E4A689A2C685E9FF21F61B5B4B4E08445CBAEB784A43760A0C69BE1D1590BB3F
'use strict';
import $log from 'hlog';
import SpcPastResultsDetailsController from './spcPastResultsDetails.controller';

let standaloneController = null;

class SpcPastResultsDetailsStandaloneController extends SpcPastResultsDetailsController {
    constructor(spcPastResultsDetailsService, dataService, $state, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService, spcPastResultsDomainStandalone) {
        super(spcPastResultsDetailsService, dataService, $state, spcPastResultsDomainStandalone, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService);

        standaloneController = this;
    }

    loadData(params) {
        $log.info('loadData');
        return new Promise((resolve) => {
            this.spcPastResultsDetailsService.listSpcSubgroups(params).then(data => {
                $log.info('spcPastResultList: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else {
                    this.spcPastResultsDetailsService.listSpcPoints(params).then(pointsData => {
                        if (pointsData.message) {
                            let warningMessage = this.vari[0][pointsData.message] ? this.vari[0][pointsData.message] : pointsData.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        } else {
                            this.domain.gridData = data.spcSubgroupList;
                            this.domain.originalData = angular.copy(data.spcSubgroupList);
                            this.domain.currentRecordIndex = this.domain.gridData.length > 0 ? this.domain.gridData.length - 1 : 0;
                            this.domain.currentSelectedRecord = this.domain.gridData[this.domain.currentRecordIndex];
                            this.domain.points = pointsData.spcPointList;
                            this.domain.createMapSource();
                            resolve(true);
                        }
                    });
                }
            });
        });
    }

    allowPrevRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex > 0;
    }

    prevRecord() {
        if (this.allowPrevRecord()) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    allowNextRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex < this.domain.gridData.length - 1;
    }

    nextRecord() {
        if (this.allowNextRecord()) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    allowFirstRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex > 0;
    }

    firstRecord() {
        if (this.allowFirstRecord()) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    allowLastRecord() {
        return this.domain.gridData && this.domain.gridData.length > 1 && this.domain.currentRecordIndex < this.domain.gridData.length - 1;
    }

    lastRecord() {
        if (this.allowLastRecord()) {
            this.domain.currentRecordIndex = this.domain.gridData.length - 1;
            this.setRecord(this.domain.gridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if (Object.keys(this.domain.currentSelectedRecord).length === 0 && this.domain.currentSelectedRecord.constructor === Object) {
            this.domain.sessionAvailable = false;
        } else {
            this.domain.sessionAvailable = true;
        }
        this.scope.$broadcast('SPC_PAST_RESULTS_RECORD_CHANGED');
    }
}

export function openStandaloneSpcPastResultsDetails(params) {
    if (standaloneController) {
        standaloneController.showWorkCenter = params.machine == 'FROMRI' ? false : true;
        standaloneController.getSetup().then(success => {
            if (success) {
                standaloneController.loadData(params).then((success1) => {
                    if (success1) {
                        angular.element('#standalonewSpcPartResultsDetails').modal('show');
                        standaloneController.clearValues();
                        standaloneController.loadChartData();
                        standaloneController.setupCharts();
                    }
                });
            }
        });
    }
}

export default SpcPastResultsDetailsStandaloneController;
