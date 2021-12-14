// LINT_TAG 28841589034E0A97A1B0BC2486B14894255568B371AA257C461D14F204592A30
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProcessToDefectRelationController extends ComponentController {
    constructor(name, dataService, peocesstodefectrelationdomain, processtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, peocesstodefectrelationdomain);
        this.domain = peocesstodefectrelationdomain;
        this.processtodefectrelationservice = processtodefectrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmProcessToDefect953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmProcessToDefect953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getProcessData(processData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? processData.businessUnit : this.userData.businessUnit,
            "processCode":  processData.processCode,
            "queryLbu":     this.domain.usingChildren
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
        this.domain.selectedProcessIndex--;
        this.setRecord(this.domain.processListGridData[this.domain.selectedProcessIndex]);
    }

    nextRecord() {
        this.domain.selectedProcessIndex++;
        this.setRecord(this.domain.processListGridData[this.domain.selectedProcessIndex]);
    }

    firstRecord() {
        this.domain.selectedProcessIndex = 0;
        this.setRecord(this.domain.processListGridData[this.domain.selectedProcessIndex]);
    }

    lastRecord() {
        this.domain.selectedProcessIndex = this.domain.processListGridData.length - 1;
        this.setRecord(this.domain.processListGridData[this.domain.selectedProcessIndex]);
    }

    setRecord(record) {
        this.domain.selectedProcess = record;
        this.getProcessData(record);
    }

    allowPrev() {
        return this.domain.processListGridData && !this.domain.recordEdited && this.domain.selectedProcessIndex > 0;
    }

    allowNext() {
        return this.domain.processListGridData && this.domain.selectedProcessIndex < this.domain.processListGridData.length - 1 && !this.domain.recordEdited;
    }
}
export default ProcessToDefectRelationController;