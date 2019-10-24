// LINT_TAG 5CA5A5E21EE231424DC4E4DB8E6E21484B6AD8982BE38ABA279DCEEBF73C0A8C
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

        // if ( this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        // }
    }

    getProgramData(programData, onClick) {
        if (programData &&
            programData.programCode &&
            programData.businessUnit) {
            let params = {
                "businessUnit": programData.businessUnit,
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
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1 && this.domain.selectedProgramIndex > 0) {
            this.domain.selectedProgramIndex--;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    nextRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1 && this.domain.selectedProgramIndex < this.domain.programCodeList.length - 1) {
            this.domain.selectedProgramIndex++;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    firstRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1) {
            this.domain.selectedProgramIndex = 0;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    lastRecord() {
        if (this.domain.programCodeList && this.domain.programCodeList.length > 1) {
            this.domain.selectedProgramIndex = this.domain.programCodeList.length - 1;
            this.domain.selectedProgram = this.domain.programCodeList[this.domain.selectedProgramIndex];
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
        if (this.domain.programCodeList) {
            result = (this.domain.selectedProgramIndex < (this.domain.programCodeList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.programCodeList) {
            result = (this.domain.selectedProgramIndex < (this.domain.programCodeList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default ProgramToNotificationRelationController;