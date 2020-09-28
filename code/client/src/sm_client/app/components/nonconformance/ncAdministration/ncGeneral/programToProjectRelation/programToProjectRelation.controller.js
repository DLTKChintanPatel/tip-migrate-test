// LINT_TAG 74724EAC54E4692328973DFAEE6C8C2158685864E768E6D233E33F390F746DC5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProgramToProjectRelationController extends ComponentController {
    constructor(name, dataService, programtoprojectrelationdomain, programtoprojectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = programtoprojectrelationdomain;
        this.programtoprojectrelationservice = programtoprojectrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmProgramToProject953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmProgramToProject953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getProgramData(programData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "programCode":  programData.programCode
        };
        this.dataService.getProgramProjectData(params)
            .then(data => {
                $log.info('programProjectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramProjectWarningModal').modal('show');
                } else {
                    if (data.data.programProjectData) {
                        this.domain.programProjectData = data.data.programProjectData;
                    } else {
                        this.domain.programProjectData = [];
                    }

                    if (onClick) {
                        this.navigateToProjectCodeRelTab();
                    } else {
                        this.Scope.$broadcast('PROGRAM_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.programtoprojectrelation.programtoprojectrelationlist');
    }

    navigateToProjectCodeRelTab() {
        this.$state.go('app.programtoprojectrelation.programtoprojectrelationprojectcode');
    }

    //navigation
    prevRecord() {
        if (this.domain.programList && this.domain.programList.length > 1 && this.domain.selectedProgramIndex > 0) {
            this.domain.selectedProgramIndex--;
            this.domain.selectedProgram = this.domain.programList[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    nextRecord() {
        if (this.domain.programList && this.domain.programList.length > 1 && this.domain.selectedProgramIndex < this.domain.programList.length - 1) {
            this.domain.selectedProgramIndex++;
            this.domain.selectedProgram = this.domain.programList[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    firstRecord() {
        if (this.domain.programList && this.domain.programList.length > 1) {
            this.domain.selectedProgramIndex = 0;
            this.domain.selectedProgram = this.domain.programList[this.domain.selectedProgramIndex];
            this.getProgramData(this.domain.selectedProgram);
        }
    }

    lastRecord() {
        if (this.domain.programList && this.domain.programList.length > 1) {
            this.domain.selectedProgramIndex = this.domain.programList.length - 1;
            this.domain.selectedProgram = this.domain.programList[this.domain.selectedProgramIndex];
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
        if (this.domain.programList) {
            result = (this.domain.selectedProgramIndex < (this.domain.programList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.programList) {
            result = (this.domain.selectedProgramIndex < (this.domain.programList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default ProgramToProjectRelationController;