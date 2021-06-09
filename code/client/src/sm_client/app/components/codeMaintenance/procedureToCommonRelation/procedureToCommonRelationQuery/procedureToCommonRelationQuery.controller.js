// LINT_TAG F59BC401F87BCFD8316D38CBCB6C87F9E0FD3A46C218F0EDE8323E96FE7BE4BB
'use strict';
import $log from 'hlog';
import procedureToCommonRelationController from '../procedureToCommonRelation.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import { openProcedureCodeFindForm } from '../../../common/procedureCodeFindForm/procedureCodeFindForm.controller';
//import {openProcedureFindForm} from '../../../common/procedureFindForm/procedureFindForm.controller';
class procedureToCommonRelationQueryController extends procedureToCommonRelationController {
    constructor(procedureToCommonRelationQueryService, dataService, $state, proceduretocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('procedureToCommonRelationQuery', dataService, proceduretocommonrelationdomain, procedureToCommonRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = proceduretocommonrelationdomain;
        this.procedureToCommonRelationQueryService = procedureToCommonRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        // this.queryData = [];
        this.QueryListData = [];
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("procedureToCommonRelationQuery tip:logout");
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
        // if (this.queryData.commRefNum == undefined) {
        let params = {
            // deptNumber: this.queryData.programCode,
            // businessUnit: "ERP"
            ...this.domain.queryData,
            "businessUnit": this.userData.businessUnit,
            "status":       "A",
        };
        this.dataService.listProcedureCode(params)
            .then(data => {
                $log.info('listProcedureCode: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProgramWarningModal').modal('show');
                } else {
                    this.domain.programCodeList = data.data.gtCommCodeList;
                    this.domain.selectedProgram = null;
                    this.domain.selectedProgramIndex = -1;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });

        // } else {
        //     this.domain.programCodeList = this.QueryListData;
        //     this.domain.selectedProgram = null;
        //     this.navigateToListTab();
        // }
    }
    openProcedureFindForm() {
        angular.element('#procedureQuery').modal('show');
        openProcedureFindForm(this, true);
    }
    openProcedureCodeFindForm() {
        angular.element('#ProcedureCodeQuery').modal('show');
        // angular.element('#ProcedureCodeQuery').modal('show');

        // if(this.queryData.primaryGtLocationContact!=undefined)
        //     this.flag=true;
        // else
        // this.flag=true;this.flag2=false;this.flag1=false;
        openProcedureCodeFindForm(this);
    }
    navigateToListTab() {
        this.$state.go('app.proceduretocommonrelation.proceduretocommonrelationlist');
    }

    //Find Form Start

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }
    procedureCodeFindFormGridClickOK(selectedRow) {
        angular.element('#ProcedureCodeQuery').modal('hide');
        this.domain.queryData.commRefNum = selectedRow[0].commRefNum;
        this.domain.queryData.commDesc = selectedRow[0].commDesc;
        this.QueryListData = selectedRow;
    }
    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.queryData.programCode = selectedRow[0].programCode;
    }

    //Find Form End

    clearProgram() {
        this.domain.queryData = {};
    }
}

export default procedureToCommonRelationQueryController;