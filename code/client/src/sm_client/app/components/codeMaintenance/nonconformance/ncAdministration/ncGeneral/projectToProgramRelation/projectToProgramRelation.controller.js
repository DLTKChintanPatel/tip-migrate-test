// LINT_TAG 8175B244DD64D23B4E6EE2CE80D7CC876D3551C484DD37806727156DED7B80B8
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
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.NCfrmProjectToProgram199.accessType == "V" || !this.userData.menuAccessMap.NCfrmProjectToProgram199.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
    }

    getProjectData(projectData, onClick) {
        let params = {
            businessUnit: this.userData.businessUnit,
            project: projectData.project,
        }
        this.dataService.getProjectProgramData(params)
            .then(data => {
                $log.info('ProjectProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProjectProgramWarningModal').modal('show');
                }
                else {
                    if(data.data.projectProgramData){
                        this.domain.projectProgramData = data.data.projectProgramData;
                    }else{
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
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex]
            this.getProjectData(this.domain.selectedProject)
        }
    }

    nextRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1 && this.domain.selectedProjectIndex < this.domain.projectList.length - 1) {
            this.domain.selectedProjectIndex++;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex]
            this.getProjectData(this.domain.selectedProject)
        }

    }

    firstRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1) {
            this.domain.selectedProjectIndex = 0;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex]
            this.getProjectData(this.domain.selectedProject)
        }

    }

    lastRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1) {
            this.domain.selectedProjectIndex = this.domain.projectList.length - 1;
            this.domain.selectedProject = this.domain.projectList[this.domain.selectedProjectIndex]
            this.getProjectData(this.domain.selectedProject)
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