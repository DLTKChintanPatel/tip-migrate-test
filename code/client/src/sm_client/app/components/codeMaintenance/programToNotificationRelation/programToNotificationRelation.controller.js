// LINT_TAG 8E5C915F1E40E59E2E78640842500F08EED8C18B485CFA6129C3DFE9EC72EE2B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';

class ProgramToNotificationRelationController extends ComponentController {
    constructor(name, dataService, programtonotificationrelationdomain, programtonotificationrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = programtonotificationrelationdomain;
        this.programtonotificationrelationservice = programtonotificationrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.gtData.gtAccessMap.GTfrmGtProgramToLogin476.accessType == "V" || !this.userData.gtData.gtAccessMap.GTfrmGtProgramToLogin476.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
    }

    getProgramData(programData, onClick) {
        if (programData &&
            programData.programCode &&
            programData.businessUnit) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "programCode":  programData.programCode,
            };
            this.dataService.getProgramToLoginRelList(params)
                .then(data => {
                    $log.info('programNcrApprovalData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#generalProgramNcrApprovalWarningModal').modal('show');
                    } else {
                        if (data.data.gtProgramToLoginList) {
                            this.domain.programCodeNcrApprovalData = data.data.gtProgramToLoginList;
                        } else {
                            this.domain.programCodeNcrApprovalData = [];
                        }

                        if (onClick) {
                            this.navigateToResultRelTab();
                        } else {
                            this.Scope.$broadcast('PROGRAM_CODE_CHANGED');
                        }
                    }
                });
        }
    }

    navigateToListTab() {
        this.$state.go('app.programtonotificationrelation.programtonotificationrelationlist');
    }

    navigateToResultRelTab() {
        this.$state.go('app.programtonotificationrelation.programtonotificationrelationformview');
    }

    //navigation
    prevRecord() {
        if (this.domain.programCodeListGridData && this.domain.programCodeListGridData.length > 1 && this.domain.selectedProgramIndex > 0) {
            this.domain.selectedProgramIndex--;
            this.domain.selectedProgram = this.domain.programCodeListGridData[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    nextRecord() {
        if (this.domain.programCodeListGridData && this.domain.programCodeListGridData.length > 1 && this.domain.selectedProgramIndex < this.domain.programCodeListGridData.length - 1) {
            this.domain.selectedProgramIndex++;
            this.domain.selectedProgram = this.domain.programCodeListGridData[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    firstRecord() {
        if (this.domain.programCodeListGridData && this.domain.programCodeListGridData.length > 1) {
            this.domain.selectedProgramIndex = 0;
            this.domain.selectedProgram = this.domain.programCodeListGridData[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    lastRecord() {
        if (this.domain.programCodeListGridData && this.domain.programCodeListGridData.length > 1) {
            this.domain.selectedProgramIndex = this.domain.programCodeListGridData.length - 1;
            this.domain.selectedProgram = this.domain.programCodeListGridData[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedProgramIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedProgramIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.programCodeListGridData) {
            result = (this.domain.selectedProgramIndex < (this.domain.programCodeListGridData.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.programCodeListGridData) {
            result = (this.domain.selectedProgramIndex < (this.domain.programCodeListGridData.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.programCodeList.slice(),
            "paginate": false
        });
        this.domain.programCodeListGridData = this.domain.mapSource.store()._array.slice();
    }
}
export default ProgramToNotificationRelationController;