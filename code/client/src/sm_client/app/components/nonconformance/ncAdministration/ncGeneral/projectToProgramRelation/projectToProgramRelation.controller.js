// LINT_TAG 8B79BE2B1AF4BD76FAA3DDE8F428AD3FEE9CDFFBF5231AF5A6835817A8AA61D6
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProjectToProgramRelationController extends ComponentController {
    constructor(name, dataService, projecttoprogramrelationdomain, projecttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = projecttoprogramrelationdomain;
        this.projecttoprogramrelationservice = projecttoprogramrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        if ( this.userData.menuAccessMap.MDfrmProjectToProgram953.accessType == "V" || !this.userData.menuAccessMap.MDfrmProjectToProgram953.accessType ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
        this.vari = this.dataService.returnLanguage();
    }

    getProjectData(projectData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "project":      projectData.project,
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
        if (this.domain.projectList && this.domain.projectList.length > 1 && this.domain.selectedProjectIndex > 0) {
            this.domain.selectedProjectIndex--;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex];
            this.getProjectData(this.domain.selectedProject);
        }
    }

    nextRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1 && this.domain.selectedProjectIndex < this.domain.projectList.length - 1) {
            this.domain.selectedProjectIndex++;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex];
            this.getProjectData(this.domain.selectedProject);
        }
    }

    firstRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1) {
            this.domain.selectedProjectIndex = 0;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex];
            this.getProjectData(this.domain.selectedProject);
        }
    }

    lastRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1) {
            this.domain.selectedProjectIndex = this.domain.projectList.length - 1;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex];
            this.getProjectData(this.domain.selectedProject);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedProjectIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedProjectIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.projectList) {
            result = (this.domain.selectedProjectIndex < (this.domain.projectList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.projectList) {
            result = (this.domain.selectedProjectIndex < (this.domain.projectList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default ProjectToProgramRelationController;