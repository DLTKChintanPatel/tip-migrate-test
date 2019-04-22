// LINT_TAG DDF2D4089BE6E4A81868683A47B1C044429758415629C99E5E660A8A39FE55F2
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from '../planningApprovalType.controller'

class PlanningApprovalTypeQueryController extends PlanningApprovalTypeController
{
    constructor(planningApprovalTypeQueryService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService){
        super("planningApprovalTypeQuery", planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.planningApprovalTypeQueryService = planningApprovalTypeQueryService;
        this.parentScope = $scope.$parent;
    }   

    clearQuery(){
        $log.info('clearQuery');
        this.domain.queryData = {
            active: true
        };
    }

    getQueryData(){
        $log.info('queryData');
        let params = {
            programCode: this.domain.queryData.programCode,
            programDesc: this.domain.queryData.programDesc,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.planningApprovalTypeQueryService.getPlanningApprovalTypeList(params)
            .then( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalApprovalTypeGridData = data.programCodes;
                    this.domain.currentApprovalTypeRecordIndex = 0;
                    this.domain.currentSelectedApprovalTypeRecord = {};
                    this.$state.go('app.planningapprovaltype.planningapprovaltypelist');
                }
            } );
    }

} 
export default PlanningApprovalTypeQueryController;