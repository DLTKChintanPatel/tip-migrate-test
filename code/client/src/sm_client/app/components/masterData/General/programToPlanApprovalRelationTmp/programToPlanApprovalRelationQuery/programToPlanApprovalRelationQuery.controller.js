// LINT_TAG 9915A71DB9037EBAB845F192EA6D9432D8DEF82D63203FFE494801476040BD2D
'use strict';
import $log from 'hlog';
import ProgramToPlanApprovalRelationController from '../programToPlanApprovalRelation.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';

class ProgramToPlanApprovalRelationQueryController extends ProgramToPlanApprovalRelationController {
    constructor(programToPlanApprovalRelationQueryService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $location, $timeout, programToPlanApprovalRelationService, messageDialogBoxService) {
        super("programToPlanApprovalRelationQuery", programToPlanApprovalRelationService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.programToPlanApprovalRelationQueryService = programToPlanApprovalRelationQueryService;
        this.parentScope = $scope.$parent;
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            "active": true
        };
        this.domain.usingChildren = false;
    }

    getQueryData() {
        $log.info('queryData');
        let params = {
            "programCode":  this.domain.queryData.programCode,
            "programDesc":  this.domain.queryData.programDesc,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.domain.queryData.loginId,
            "queryLbu":     this.domain.usingChildren
        };
        this.programToPlanApprovalRelationQueryService.getProgramCodeList(params)
            .then( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalProgramCodeGridData = data.programCodes;
                    this.domain.currentProgramCodeRecordIndex = 0;
                    this.domain.currentSelectedProgramCodeRecord = {};
                    this.$state.go('app.programtoplanapprovalrelation.programtoplanapprovalrelationlist');
                }
            } );
    }

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRecords) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRecords && selectedRecords.length > 0 && selectedRecords[0].loginId) {
            this.domain.queryData.loginId = selectedRecords[0].loginId;
        }
    }

    openProgramFindForm() {
        angular.element("#programQuery").modal("show");
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(selectedRecords) {
        if (selectedRecords && selectedRecords.length > 0 && selectedRecords[0].programCode) {
            this.domain.queryData.programCode = selectedRecords[0].programCode;
        }
    }
}
export default ProgramToPlanApprovalRelationQueryController;