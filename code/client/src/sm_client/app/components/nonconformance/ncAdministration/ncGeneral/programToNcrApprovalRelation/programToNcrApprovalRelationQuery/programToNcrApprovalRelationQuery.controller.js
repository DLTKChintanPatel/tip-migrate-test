// LINT_TAG C4840AF8BFDDF03F54A6083DDD35615E1658BB1A63BB943988D078AC8E3689BB
'use strict';
import $log from 'hlog';
import programToNcrApprovalRelationController from '../programToNcrApprovalRelation.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';

class programToNcrApprovalRelationQueryController extends programToNcrApprovalRelationController {
    constructor(programToNcrApprovalRelationQueryService, dataService, $state, programtoncrapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('programToNcrApprovalRelationQuery', dataService, programtoncrapprovalrelationdomain, programToNcrApprovalRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = programtoncrapprovalrelationdomain;
        this.programToNcrApprovalRelationQueryService = programToNcrApprovalRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("programToNcrApprovalRelationQuery tip:logout");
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
            "businessUnit":      this.userData.businessUnit,
            "programCode":       this.queryData.programCode ? this.queryData.programCode.toUpperCase() : "",
            "programDesc":       this.queryData.programDesc ? this.queryData.programDesc : "",
            "useProgramMrbAppr": this.queryData.useProgramMrbAppr == true ? 'T' : (this.queryData.useProgramMrbAppr == false ? 'F' : this.queryData.useProgramMrbAppr),
            "queryLbu":          this.domain.usingChildren
        };
        this.dataService.getNCProgramList(params)
            .then(data => {
                $log.info('ProgramList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramWarningModal').modal('show');
                } else {
                    this.domain.originalGridData = data.data.programList;
                    this.domain.selectedProgram = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.programtoncrapprovalrelation.programtoncrapprovalrelationlist');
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
        this.domain.usingChildren = false;
    }
}

export default programToNcrApprovalRelationQueryController;