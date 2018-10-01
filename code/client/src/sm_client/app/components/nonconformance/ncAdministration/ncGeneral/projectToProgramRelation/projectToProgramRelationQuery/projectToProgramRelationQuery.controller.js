// LINT_TAG AE325367A2FB7C5A2225FE7B914B180B8E28600652B7C949968E64F76FA57606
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
            businessUnit: this.userData.businessUnit,
            project: this.queryData.project ? this.queryData.project.toUpperCase() : "",
        }
        this.dataService.getNCProjectList(params)
            .then(data => {
                $log.info('ProjectList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProjectWarningModal').modal('show');
                }
                else {
                    this.domain.projectList = data.data.projectList;
                    this.domain.selectedProject = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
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
    }

    //Find Form End

    clearProject(){
        this.queryData = [];
    }
}

export default projectToProgramRelationQueryController;