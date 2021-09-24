// LINT_TAG 8FC3EDA0DB0F4EDD090AA244777FFB1D436AED3082DE463457417B34A53ABDC4
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from '../planningApprovalType.controller';

class PlanningApprovalTypeQueryController extends PlanningApprovalTypeController {
    constructor(planningApprovalTypeQueryService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService) {
        super("planningApprovalTypeQuery", planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.domain = planningApprovalTypeDomain;
        this.planningApprovalTypeQueryService = planningApprovalTypeQueryService;
        this.parentScope = $scope.$parent;

        let that = this;
        $scope.$on('LANGUAGE_READY', function () {
            that.vari = that.dataService.returnLanguage();
        });

        this.domain.setQueryModeBtnState();
    }

    clearQuery() {
        this.domain.resetQueryModel();
    }

    queryData() {
        let params = {
            "approvalType":      this.domain.queryModel.approvalType,
            "description":       this.domain.queryModel.approvalDesc,
            "approvalGroup":     this.domain.queryModel.approvalGroup,
            "requireCompleteCm": (this.domain.queryModel.requireCompleteCm != null && this.domain.queryModel.requireCompleteCm != undefined) ? (this.domain.queryModel.requireCompleteCm == true ? "T" : "F") : null,
            "active":            this.domain.queryModel.active,
            "businessUnit":      this.userData.businessUnit,
        };

        this.domain.isActiveQuery = this.domain.queryModel.active;

        this.planningApprovalTypeQueryService.getPlanningApprovalTypeList(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //Fresh Query, reset domain data
                    this.domain.gridData = [];
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;

                    //Assign domain data
                    if (data.approvalList != null) {
                        let tempData = data.approvalList.map(item => {
                            item.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(item.dateModified);
                            return item;
                        });
                        this.domain.gridData = tempData;

                        //Initial, this will get changes when grid rendered
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }

                    //Move to list
                    this.domain.formMode = this.enums.FROM_MODE_BROWSE;
                    this.$state.go('app.planningapprovaltype.planningapprovaltypelist');
                }
            });
    }
}
export default PlanningApprovalTypeQueryController;
