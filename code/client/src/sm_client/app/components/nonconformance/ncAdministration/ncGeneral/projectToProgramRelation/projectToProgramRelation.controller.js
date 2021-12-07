// LINT_TAG 95A234DD1E16CA7B2B602E800268E51F6EE5D6B090B81DD724F0D3C6082AF18C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProjectToProgramRelationController extends ComponentController {
    constructor(name, dataService, projecttoprogramrelationdomain, projecttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, projecttoprogramrelationdomain);
        this.domain = projecttoprogramrelationdomain;
        this.projecttoprogramrelationservice = projecttoprogramrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmProjectToProgram953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmProjectToProgram953.accessType == "V"  ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getProjectData(projectData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? projectData.businessUnit : this.userData.businessUnit,
            "project":      projectData.project,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProjectProgramData(params)
            .then(data => {
                $log.info('ProjectProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProjectProgramWarningModal').modal('show');
                } else {
                    if (data.data.projectProgramData) {
                        this.domain.projectProgramData = data.data.projectProgramData;
                    } else {
                        this.domain.projectProgramData = [];
                    }

                    if (onClick) {
                        this.navigateToProgramCodeRelTab();
                    } else {
                        this.Scope.$broadcast('PROJECT_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.projecttoprogramrelation.projecttoprogramrelationlist');
    }

    navigateToProgramCodeRelTab() {
        this.$state.go('app.projecttoprogramrelation.projecttoprogramrelationprogramcode');
    }

    //navigation
    prevRecord() {
        this.domain.selectedProjectIndex--;
        this.setRecord(this.domain.projectListGridData[this.domain.selectedProjectIndex]);
    }

    nextRecord() {
        this.domain.selectedProjectIndex++;
        this.setRecord(this.domain.projectListGridData[this.domain.selectedProjectIndex]);
    }

    firstRecord() {
        this.domain.selectedProjectIndex = 0;
        this.setRecord(this.domain.projectListGridData[this.domain.selectedProjectIndex]);
    }

    lastRecord() {
        this.domain.selectedProjectIndex = this.domain.projectListGridData.length - 1;
        this.setRecord(this.domain.projectListGridData[this.domain.selectedProjectIndex]);
    }

    setRecord(record) {
        this.domain.selectedProject = record;
        this.getProjectData(record);
    }

    allowPrev() {
        return this.domain.projectListGridData && this.domain.selectedProjectIndex > 0 && !this.domain.recordEdited;
    }

    allowNext() {
        return this.domain.projectListGridData && this.domain.selectedProjectIndex < this.domain.projectListGridData.length - 1  && !this.domain.recordEdited;
    }
}
export default ProjectToProgramRelationController;