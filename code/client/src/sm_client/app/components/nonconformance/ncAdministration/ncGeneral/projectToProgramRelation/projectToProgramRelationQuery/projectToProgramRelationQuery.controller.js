// LINT_TAG C74E60C2ED0E1261ED7A172D5D43DD62871FAF8C010DDBDB786D2451F794C955
'use strict';
import $log from 'hlog';
import projectToProgramRelationController from '../projectToProgramRelation.controller';
import { openProjectFindForm } from '../../../../../common/projectFindForm/projectFindForm.controller';

class projectToProgramRelationQueryController extends projectToProgramRelationController {
    constructor(projectToProgramRelationQueryService, dataService, $state, projecttoprogramrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('projectToProgramRelationQuery', dataService, projecttoprogramrelationdomain, projectToProgramRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = projecttoprogramrelationdomain;
        this.projectToProgramRelationQueryService = projectToProgramRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.domain.screenIsViewOnly = this.domain.accessType != 'E';

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("projectToProgramRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    queryProject() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "project":      this.queryData.project ? this.queryData.project.toUpperCase() : "",
            "projectDesc":  this.queryData.projectDesc ? this.queryData.projectDesc : "",
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getNCProjectList(params)
            .then(data => {
                $log.info('ProjectList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProjectWarningModal').modal('show');
                } else {
                    this.domain.projectList = data.data.projectList;
                    this.domain.selectedProject = null;
                    this.domain.selectedProjectIndex = -1;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.projecttoprogramrelation.projecttoprogramrelationlist');
    }

    //Find Form Start

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.queryData.project = selectedRow[0].project;
        this.queryData.contract = selectedRow[0].contract;
        this.queryData.priorityRating = selectedRow[0].priorityRating;
    }

    //Find Form End

    clearProject() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }
}

export default projectToProgramRelationQueryController;