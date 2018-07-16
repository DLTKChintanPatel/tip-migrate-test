'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';

class IpCommonCriteriaReviewApprovalController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout );

        this.domain = ipcommoncriteriadomain;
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
        return this.domain.commonCriteriaIndex !== null && this.domain.currentCommonCriterion.critStatus !== 'W' && this.domain.currentCommonCriterion.critStatus !== 'A';
    }

    isMarkAsApprovedEnabled() {
        return this.domain.commonCriteriaIndex !== null && this.domain.currentCommonCriterion.critStatus === 'W';
    }

    readyForApproval() {
        if(!this.ipSetup) {
            return;
        }
        if(this.domain.currentCommonCriterion.whoModified === this.userData.loginId) {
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
        if(this.domain.currentCommonCriterion) {
            let date = new Date();
            this.domain.currentCommonCriterion.completedBy = this.userData.loginId;
            this.domain.currentCommonCriterion.dateCompleted = this.dateToFrmtDate(date);
            this.domain.currentCommonCriterion.critStatus = 'W';
            this.domain.changeMade = true;
        }
    }

    markAsApproved() {
        if(!this.ipSetup) {
            return;
        }
        if(this.domain.currentCommonCriterion.whoModified === this.userData.loginId) {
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
        if(this.domain.currentCommonCriterion) {
            let date = new Date();
            this.domain.currentCommonCriterion.approvedBy = this.userData.loginId;
            this.domain.currentCommonCriterion.dateApproved = this.dateToFrmtDate(date);
            this.domain.currentCommonCriterion.critStatus = 'A';
            this.domain.changeMade = true;
        }
    }
}

export default IpCommonCriteriaReviewApprovalController;
