// LINT_TAG 9692933F998ABB1092A7622C8441545410A351FBEF43AB7AD6CAA3431060B0E7
'use strict';
import $log from 'hlog';
import RiSpecificCriteriaController from '../riSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiSpecificCriteriaReviewController extends RiSpecificCriteriaController {
    constructor(riSpecificCriteriaReviewService, dataService, $state, rispecificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('riSpecificCriteriaReview', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.riSpecificCriteriaReviewService = riSpecificCriteriaReviewService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = rispecificcriteriadomain;
        this.$state = $state;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riSpecificCriteriaReview tip:logout");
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

        // $scope.$on('UPDATE_DOMAIN_OBJ', function(event,arg){
        //     self.updateDomainCritObjectOnTabChange();
        // });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            // self.domain.requiredToolsListNeedsLoading = true;
            self.isDataModified = false;
            self.loadDataOnScreen();
        });

        this.isDataModified = false;
        // this.readyForApprDisable = false;
        // this.markAsApprDisable = false;
        this.loadDataOnScreen();
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        // if (!this.domain.modifiedCritRecord) {
        if (this.domain.selectedListRow && this.domain.selectedListRow.riCriteriaPk && this.domain.selectedListRow.riCriteriaPk > 0) {
            this.updateHeaderInfo(this.domain.selectedListRow);
            this.dateApproved = this.dataService.dateToFrmtDateDetailed(this.domain.selectedListRow.dateApproved);
            // if (this.domain.requiredToolsListNeedsLoading) {
            this.getRequiredToolsGridList(this.domain.selectedListRow);
            // }
        }
        // } else {
        //     this.updateHeaderInfo(this.domain.modifiedCritRecord);
        //     this.dateApproved = this.dataService.dateToFrmtDateDetailed(this.domain.modifiedCritRecord.dateApproved);
        //     if (this.domain.requiredToolsListNeedsLoading) {
        //         this.getRequiredToolsGridList(this.domain.modifiedCritRecord);
        //     }
        // }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
        // this.domain.createNewDisable = true
        this.domain.saveDataDisable = true;
        if (this.domain.accessType != "E" || this.domain.riSetup.reqCritApproval == "F" || !this.domain.selectedListRow || ( this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit)) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
        }
    }

    dataChanged() {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.dataChangedParentClass();
        }
    }

    markAsApproved() {
        if (!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInRiSetupApprGrp()) {
            if (!this.domain.modifiedCritRecord) {
                this.domain.modifiedCritRecord = angular.copy(this.domain.selectedListRow);
            }
            this.domain.modifiedCritRecord.approvedBy = this.userData.loginId;
            this.domain.modifiedCritRecord.isApprovedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
            setTimeout(() => {
                this.scope.$apply();
            });
        }
    }

    isLoginIdSameAsRevisedBy() {
        if (this.domain.riSetup.reqApprovalDiff == "T" && this.domain.selectedListRow && this.domain.selectedListRow.whoModified == this.userData.loginId) {
            this.messageDialogBoxService.show(this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInRiSetupApprGrp() {
        if (this.domain.riSetup.approvalGroup && (this.userData.approvalGroups.IP.indexOf(this.domain.riSetup.approvalGroup) == -1)) {
            let warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            warningMessage = warningMessage.replace( "%1%", this.domain.riSetup.approvalGroup );
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }
}

export default RiSpecificCriteriaReviewController;
