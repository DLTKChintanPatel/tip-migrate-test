// LINT_TAG 725512CBF9688EDDD905F39C069B55829AE4A9E5EC9468C3BAE318718EE494F0
'use strict';
import $log from 'hlog';
import projectToNcrApprovalRelationController from '../projectToNcrApprovalRelation.controller';
import { openProjectFindForm } from '../../../../../common/projectFindForm/projectFindForm.controller';

class projectToNcrApprovalRelationQueryController extends projectToNcrApprovalRelationController {
    constructor(projectToNcrApprovalRelationQueryService, dataService, $state, projecttoncrapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('projectToNcrApprovalRelationQuery', dataService, projecttoncrapprovalrelationdomain, projectToNcrApprovalRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = projecttoncrapprovalrelationdomain;
        this.projectToNcrApprovalRelationQueryService = projectToNcrApprovalRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("projectToNcrApprovalRelationQuery tip:logout");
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
            contract: this.queryData.contract ? this.queryData.contract : "",
            priorityRating: this.queryData.priorityRating ? this.queryData.priorityRating: "",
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
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
        this.$state.go('app.projecttoncrapprovalrelation.projecttoncrapprovalrelationlist'); 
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

export default projectToNcrApprovalRelationQueryController;