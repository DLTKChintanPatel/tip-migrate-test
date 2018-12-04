// LINT_TAG 31A47E8C6F0C26941DEDF5978C4C51A5C649DFCB666BCDD39ED7B80B38A7E75C
'use strict';
import $log from 'hlog';
import dmDepartmentToApprovalRelationController from '../dmDepartmentToApprovalRelation.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';

class dmDepartmentToApprovalRelationQueryController extends dmDepartmentToApprovalRelationController {
    constructor(dmDepartmentToApprovalRelationQueryService, dataService, $state, dmdepartmenttoapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('dmDepartmentToApprovalRelationQuery', dataService, dmdepartmenttoapprovalrelationdomain, dmDepartmentToApprovalRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmdepartmenttoapprovalrelationdomain;
        this.dmDepartmentToApprovalRelationQueryService = dmDepartmentToApprovalRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("dmDepartmentToApprovalRelationQuery tip:logout");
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
            businessUnit: this.userData.businessUnit,
            programCode: this.queryData.programCode ? this.queryData.programCode.toUpperCase() : "",
            programDesc: this.queryData.programDesc ? this.queryData.programDesc : "",
            useProgramMrbAppr: this.queryData.useProgramMrbAppr == true ? 'T' : (this.queryData.useProgramMrbAppr == false ? 'F' : this.queryData.useProgramMrbAppr),
        }
        this.dataService.getNCProgramList(params)
            .then(data => {
                $log.info('ProgramList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramWarningModal').modal('show');
                }
                else {
                    this.domain.programCodeList = data.data.programList;
                    this.domain.selectedProgram = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
        this.$state.go('app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationlist'); 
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

export default dmDepartmentToApprovalRelationQueryController;