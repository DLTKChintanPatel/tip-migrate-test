'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';

class IpCommonCriteriaReviewApprovalController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipCommonCriteriaReviewApproval', dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout );

        this.ipcommoncriteriadomain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.$state = $state;
        this.ipCommonCriteriaReviewApprovalMessage = '';

        this.ipCommonCriteriaService.getIpSetup({}).then(data => {
            if ( data.message ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                this.ipSetup = data.ipSetup;
            }
        });
   }

    activate () {
        super.activate();
    }

    isReadyForApprovalEnabled() {
        return this.ipcommoncriteriadomain.selectedListRow !== null && this.ipcommoncriteriadomain.selectedListRow.critStatus !== 'W' && this.ipcommoncriteriadomain.selectedListRow.critStatus !== 'A';
    }

    isMarkAsApprovedEnabled() {
        return this.ipcommoncriteriadomain.selectedListRow !== null && this.ipcommoncriteriadomain.selectedListRow.critStatus === 'W';
    }

    isCommentsEditAllowed() {
        return this.ipcommoncriteriadomain.editAccess;
    }

    readyForApproval() {
        if(!this.ipSetup) {
            return;
        }
        if(this.ipcommoncriteriadomain.selectedListRow.whoModified === this.userData.loginId) {
            if(this.ipSetup.reqApprovalDiff === 'T') {
                this.ipCommonCriteriaReviewApprovalMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
                angular.element('#ipCommonCriteriaReviewApprovalWarn').modal('show');
                return;
            }
        }
        if (this.ipSetup.approvalGroup) {
            let found = false;
            for (let module in this.userData.approvalGroup) {
                for (let approvalGroup of this.userData.approvalGroup[module]) {
                    if (approvalGroup === this.ipSetup.approvalGroup) {
                        found = true;
                        break;
                    }
                }
            }
            if (!found) {
                this.ipCommonCriteriaReviewApprovalMessage = this.vari[0].NOT_BELONG_TO_APPROVAL_GROUP_DATA_REQUIRED_IN_SETUP;
                angular.element('#ipCommonCriteriaReviewApprovalWarn').modal('show');
                return;
            }
        }
        if(this.ipcommoncriteriadomain.selectedListRow) {
            let date = new Date();
            this.ipcommoncriteriadomain.selectedListRow.completedBy = this.userData.loginId;
            this.ipcommoncriteriadomain.selectedListRow.dateCompleted = this.dateToFrmtDate(date);
            this.ipcommoncriteriadomain.selectedListRow.critStatus = 'W';
            this.ipcommoncriteriadomain.editingRecord = true;
            super.saveRecordChanges();
        }
    }

    markAsApproved() {
        if(!this.ipSetup) {
            return;
        }
        if(this.ipcommoncriteriadomain.currentCommonCriterion.whoModified === this.userData.loginId) {
            if(this.ipSetup.reqApprovalDiff === 'T') {
                this.ipCommonCriteriaReviewApprovalMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
                angular.element('#ipCommonCriteriaReviewApprovalWarn').modal('show');
                return;
            }
        }
        if (this.ipSetup.approvalGroup) {
            let found = false;
            for (let module in this.userData.approvalGroup) {
                for (let approvalGroup of this.userData.approvalGroup[module]) {
                    if (approvalGroup === this.ipSetup.approvalGroup) {
                        found = true;
                        break;
                    }
                }
            }
            if (!found) {
                this.ipCommonCriteriaReviewApprovalMessage = this.vari[0].NOT_BELONG_TO_APPROVAL_GROUP_DATA_REQUIRED_IN_SETUP;
                angular.element('#ipCommonCriteriaReviewApprovalWarn').modal('show');
                return;
            }
        }
        if(this.ipcommoncriteriadomain.selectedListRow) {
            let date = new Date();
            this.ipcommoncriteriadomain.selectedListRow.approvedBy = this.userData.loginId;
            this.ipcommoncriteriadomain.selectedListRow.dateApproved = this.dateToFrmtDate(date);
            this.ipcommoncriteriadomain.selectedListRow.critStatus = 'A';
            this.ipcommoncriteriadomain.editingRecord = true;
            super.saveRecordChanges();
        }
    }
}

export default IpCommonCriteriaReviewApprovalController;
