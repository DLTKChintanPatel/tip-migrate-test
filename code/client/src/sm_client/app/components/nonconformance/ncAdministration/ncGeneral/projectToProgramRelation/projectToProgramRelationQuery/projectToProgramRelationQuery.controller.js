// LINT_TAG 3E66C1706DC64EC3FDE9437730219BD073B1B7EC1B4EBD72C9849E77C2DEBE10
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