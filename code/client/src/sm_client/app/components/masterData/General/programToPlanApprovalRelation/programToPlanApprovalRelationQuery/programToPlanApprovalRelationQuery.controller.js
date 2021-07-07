// LINT_TAG 48927406D1E6EDEE91B0A78B3F8BAF8042C49A390A9E09B42BAA8FD6AFD1245E
'use strict';
import $log from 'hlog';
import ProgramToPlanApprovalRelationController from '../programToPlanApprovalRelation.controller';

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
    }

    getQueryData() {
        $log.info('queryData');
        let params = {
            "programCode":  this.domain.queryData.programCode,
            "programDesc":  this.domain.queryData.programDesc,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.domain.queryData.loginId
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
}
export default ProgramToPlanApprovalRelationQueryController;