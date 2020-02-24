// LINT_TAG E1531BB0B5EF63F4BD1B029E1B99593991B5ED0896CF09581F8631FA1C13840C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProcessToDefectRelationController extends ComponentController {
    constructor(name, dataService, peocesstodefectrelationdomain, processtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = peocesstodefectrelationdomain;
        this.processtodefectrelationservice = processtodefectrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.MDfrmProcessToDefect953.accessType == "V" || !this.userData.menuAccessMap.MDfrmProcessToDefect953.accessType ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getProcessData(processData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "processCode":  processData.processCode
        };
        this.dataService.getProcessDefectData(params)
            .then(data => {
                $log.info('ProcessDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProcessDefectWarningModal').modal('show');
                } else {
                    if (data.data.processDefectData) {
                        this.domain.processDefectData = data.data.processDefectData;
                    } else {
                        this.domain.processDefectData = [];
                    }

                    if (onClick) {
                        this.navigateToDefectCodeRelTab();
                    } else {
                        this.Scope.$broadcast('PROCESS_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.processtodefectrelation.processtodefectrelationlist');
    }

    navigateToDefectCodeRelTab() {
        this.$state.go('app.processtodefectrelation.processtodefectrelationdefectcode');
    }

    //navigation
    prevRecord() {
        if (this.domain.processList && this.domain.processList.length > 1 && this.domain.selectedProcessIndex > 0) {
            this.domain.selectedProcessIndex--;
            this.domain.selectedProcess = this.domain.processList[this.domain.selectedProcessIndex];
            this.getProcessData(this.domain.selectedProcess);
        }
    }

    nextRecord() {
        if (this.domain.processList && this.domain.processList.length > 1 && this.domain.selectedProcessIndex < this.domain.processList.length - 1) {
            this.domain.selectedProcessIndex++;
            this.domain.selectedProcess = this.domain.processList[this.domain.selectedProcessIndex];
            this.getProcessData(this.domain.selectedProcess);
        }
    }

    firstRecord() {
        if (this.domain.processList && this.domain.processList.length > 1) {
            this.domain.selectedProcessIndex = 0;
            this.domain.selectedProcess = this.domain.processList[this.domain.selectedProcessIndex];
            this.getProcessData(this.domain.selectedProcess);
        }
    }

    lastRecord() {
        if (this.domain.processList && this.domain.processList.length > 1) {
            this.domain.selectedProcessIndex = this.domain.processList.length - 1;
            this.domain.selectedProcess = this.domain.processList[this.domain.selectedProcessIndex];
            this.getProcessData(this.domain.selectedProcess);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedProcessIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedProcessIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.processList) {
            result = (this.domain.selectedProcessIndex < (this.domain.processList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.processList) {
            result = (this.domain.selectedProcessIndex < (this.domain.processList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default ProcessToDefectRelationController;