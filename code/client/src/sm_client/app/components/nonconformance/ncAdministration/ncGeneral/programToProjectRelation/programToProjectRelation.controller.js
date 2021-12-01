// LINT_TAG A511E3CCE5A2A528BF81BEF2C81F6FDF0C6E78B82169DF8700E272F6DA958810
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProgramToProjectRelationController extends ComponentController {
    constructor(name, dataService, programtoprojectrelationdomain, programtoprojectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, programtoprojectrelationdomain);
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
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? programData.businessUnit : this.userData.businessUnit,
            "programCode":  programData.programCode,
            "queryLbu":     this.domain.usingChildren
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
        this.domain.selectedProgramIndex--;
        this.setRecord(this.domain.programListGridData[this.domain.selectedProgramIndex]);
    }

    nextRecord() {
        this.domain.selectedProgramIndex++;
        this.setRecord(this.domain.programListGridData[this.domain.selectedProgramIndex]);
    }

    firstRecord() {
        this.domain.selectedProgramIndex = 0;
        this.setRecord(this.domain.programListGridData[this.domain.selectedProgramIndex]);
    }

    lastRecord() {
        this.domain.selectedProgramIndex = this.domain.programListGridData.length - 1;
        this.setRecord(this.domain.programListGridData[this.domain.selectedProgramIndex]);
    }

    setRecord(record) {
        this.domain.selectedProgram = record;
        this.getProgramData(record);
    }

    allowPrev() {
        return this.domain.programListGridData && this.domain.selectedProgramIndex > 0 && !this.domain.recordEdited;
    }

    allowNext() {
        return this.domain.programListGridData && this.domain.selectedProgramIndex < this.domain.programListGridData.length - 1 && !this.domain.recordEdited;
    }
}
export default ProgramToProjectRelationController;