// LINT_TAG D2EEEC53634463BE9BA111C5135C25719E43F53E22873CC7799BE55266E4BDDE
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
                            this.domain.currentRecordIndex = 0;
                            this.domain.currentSelectedRecord = {};
                            this.domain.points = pointsData.spcPointList;
                            this.domain.createMapSource();
                            resolve(true);
                        }
                    });
                }
            });
        });
    }
}

export function openStandaloneSpcPastResultsDetails(params) {
    if(standaloneController) {
        standaloneController.getSetup().then(success => {
            if(success) {
                standaloneController.loadData(params).then((success1) => {
                    if(success1) {
                        angular.element('#standaloneSpcPartResultsDetails').modal('show');
                        standaloneController.setupCharts();
                    }
                });
            }
        });
    }
}

export default SpcPastResultsDetailsStandaloneController;
