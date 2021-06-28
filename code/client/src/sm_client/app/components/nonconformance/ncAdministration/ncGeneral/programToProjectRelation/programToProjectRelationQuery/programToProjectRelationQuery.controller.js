// LINT_TAG 41E64F17300490C2304F261CF918DA1FB03ADF4CF1513DA1D3C1DE51FA19AB6F
'use strict';
import $log from 'hlog';
import programToProjectRelationController from '../programToProjectRelation.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';

class programToProjectRelationQueryController extends programToProjectRelationController {
    constructor(programToProjectRelationQueryService, dataService, $state, programtoprojectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('programToProjectRelationQuery', dataService, programtoprojectrelationdomain, programToProjectRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = programtoprojectrelationdomain;
        this.programToProjectRelationQueryService = programToProjectRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("programToProjectRelationQuery tip:logout");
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
            "programDesc":       "",
            "useProgramMrbAppr": null,
        };
        this.dataService.getNCProgramList(params)
            .then(data => {
                $log.info('ProgramList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramWarningModal').modal('show');
                } else {
                    this.domain.programList = data.data.programList;
                    this.domain.selectedProgram = null;
                    this.domain.selectedProgramIndex = -1;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.programtoprojectrelation.programtoprojectrelationlist');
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

    clearProgram(){
        this.queryData = [];
    }
}

export default programToProjectRelationQueryController;