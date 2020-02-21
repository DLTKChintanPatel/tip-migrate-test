// LINT_TAG 7D88E6AE086B6C6AA15B5D39FA2C8501D2B11676A06A78F0515B715B3F626F9B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProjectToNcrApprovalRelationController extends ComponentController {
    constructor(name, dataService, projecttoncrapprovalrelationdomain, projecttoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = projecttoncrapprovalrelationdomain;
        this.projecttoncrapprovalrelationservice = projecttoncrapprovalrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.NCfrmNcProLog199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcProLog199.accessType ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getProjectData(projectData, onClick) {
        let params = {
            businessUnit: this.userData.businessUnit,
            project: projectData.project,
        }
        this.dataService.getProjectNcrApprovalData(params)
            .then(data => {
                $log.info('projectNcrApprovalData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProjectNcrApprovalWarningModal').modal('show');
                }
                else {
                    if(data.data.projectNcrApprovalData){
                        this.domain.projectNcrApprovalData = data.data.projectNcrApprovalData;
                    }else{
                        this.domain.projectNcrApprovalData = [];
                    }
                    
                    if (onClick) {
                        this.navigateToResultRelTab();
                    } else {
                        this.Scope.$broadcast('PROJECT_CHANGED');
                    }

                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.projecttoncrapprovalrelation.projecttoncrapprovalrelationlist');
    }

    navigateToResultRelTab() {
        this.$state.go('app.projecttoncrapprovalrelation.projecttoncrapprovalrelationresult');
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
export default ProjectToNcrApprovalRelationController;