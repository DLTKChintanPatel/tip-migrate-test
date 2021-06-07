// LINT_TAG 8F59621253AB2C1F7844837DC1AEE39671C46524645731AC03B505CBE2987C61
'use strict';
import $log from 'hlog';
import programToNotificationRelationController from '../programToNotificationRelation.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';

class programToNotificationRelationQueryController extends programToNotificationRelationController {
    constructor(programToNotificationRelationQueryService, dataService, $state, programtonotificationrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('programToNotificationRelationQuery', dataService, programtonotificationrelationdomain, programToNotificationRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = programtonotificationrelationdomain;
        this.programToNotificationRelationQueryService = programToNotificationRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("programToNotificationRelationQuery tip:logout");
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

    queryProgram() {
        let params = {
            //deptNumber: this.queryData.programCode,
            "programCode":  this.queryData.programCode,
            "programDesc":  this.queryData.description,
            "businessUnit": this.userData.businessUnit,
            //"useProgramMrbAppr": 'F'
        };
            //this.dataService.getGDepartmentsQueryList(params)
        this.dataService.getProgramCodeList(params)
            .then(data => {
                $log.info('ProgramList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramWarningModal').modal('show');
                } else {
                    this.domain.programCodeList = data.data.programCodes;
                    this.domain.selectedProgram = null;
                    this.domain.selectedProgramIndex = -1;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.programtonotificationrelation.programtonotificationrelationlist');
    }

    //Find Form Start

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.queryData.programCode = selectedRow[0].programCode;
    }

    //Find Form End

    clearProgram() {
        this.queryData = [];
    }
}

export default programToNotificationRelationQueryController;