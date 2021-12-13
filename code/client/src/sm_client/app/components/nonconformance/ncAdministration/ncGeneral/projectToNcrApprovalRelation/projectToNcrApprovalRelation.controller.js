// LINT_TAG 563199D1C1EC01EB71FC55F4B1D533BF93794C9C060DA4337C73E2C0CD5C793B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ProjectToNcrApprovalRelationController extends ComponentController {
    constructor(name, dataService, projecttoncrapprovalrelationdomain, projecttoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, projecttoncrapprovalrelationdomain);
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
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? projectData.businessUnit : this.userData.businessUnit,
            "project":      projectData.project,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProjectNcrApprovalData(params)
            .then(data => {
                $log.info('projectNcrApprovalData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProjectNcrApprovalWarningModal').modal('show');
                } else {
                    if (data.data.projectNcrApprovalData) {
                        this.domain.projectNcrApprovalData = data.data.projectNcrApprovalData;
                    } else {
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
            this.setRecord(this.domain.projectList[this.domain.selectedProjectIndex]);
        }
    }

    nextRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1 && this.domain.selectedProjectIndex < this.domain.projectList.length - 1) {
            this.domain.selectedProjectIndex++;
            this.setRecord(this.domain.projectList[this.domain.selectedProjectIndex]);
        }
    }

    firstRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1) {
            this.domain.selectedProjectIndex = 0;
            this.setRecord(this.domain.projectList[this.domain.selectedProjectIndex]);
        }
    }

    lastRecord() {
        if (this.domain.projectList && this.domain.projectList.length > 1) {
            this.domain.selectedProjectIndex = this.domain.projectList.length - 1;
            this.setRecord(this.domain.projectList[this.domain.selectedProjectIndex]);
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

    setRecord(record) {
        this.domain.selectedProject = record;
        this.getProjectData(this.domain.selectedProject);
    }
}
export default ProjectToNcrApprovalRelationController;