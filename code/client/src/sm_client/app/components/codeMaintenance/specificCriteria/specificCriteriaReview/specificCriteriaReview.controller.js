// LINT_TAG 1F2BAD7FB29DB21AF28D23506F70AF7E90931A50FD1BFFB65183D6C87AAE56AA
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class SpecificCriteriaReviewController extends SpecificCriteriaController {
    constructor(specificCriteriaReviewService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, workinstructiondomain) {
        super('specificCriteriaReview', dataService, specificcriteriadomain, specificCriteriaReviewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.specificCriteriaReviewService = specificCriteriaReviewService;
        this.workinstructiondomain = workinstructiondomain;
        this.parentScope = $scope.$parent.$parent.vm;
        this.specificcriteriadomain = specificcriteriadomain;
        this.$state = $state;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaReview tip:logout");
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

        $scope.$on('UPDATE_DOMAIN_OBJ', function(event, arg) {
            self.updateDomainCritObjectOnTabChange();
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        });

        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event, arg) {
            self.isDataModified = false;
            self.specificcriteriadomain.criteriaGridData = [];
            self.specificcriteriadomain.selectedListRow = {};
            self.specificcriteriadomain.modifiedCritRecord = null;
            self.specificcriteriadomain.deleteDisable = true;
            self.specificcriteriadomain.createNewDisable = true;
            self.specificcriteriadomain.saveDataDisable = true;
            self.specificcriteriadomain.headerData = {};
            self.loadDataOnScreen();
        });

        $scope.$on('WORK_INSTRUCTIONS_REFRESHED', function(event, arg) {
            self.specificcriteriadomain.selectedListRow = {};
            self.specificcriteriadomain.modifiedCritRecord = null;
            self.updateHeaderInfo();
        });

        $scope.$on('OP_STEP_LIST_CHANGED', function(event, arg) {
            self.scope.$parent.vm.scope.$parent.vm.opStepListGridData = self.workinstructiondomain.workInstructions.opListGridData;
        });

        this.isDataModified = false;
        // this.readyForApprDisable = false;
        // this.markAsApprDisable = false;
        this.loadDataOnScreen();

        if (this.$state.current.name.includes("workinstruction")) {
            $("#workInstructionIpSpecificCriteria").addClass("active");
        }
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        this.critRecord = this.specificcriteriadomain.modifiedCritRecord ? angular.copy(this.specificcriteriadomain.modifiedCritRecord) : angular.copy(this.specificcriteriadomain.selectedListRow);
        if (this.critRecord) {
            this.dateApproved = this.dateToFrmtDateDetailed(this.critRecord.dateApproved);
            this.dateCompleted = this.dateToFrmtDateDetailed(this.critRecord.dateCompleted);
            if (this.critRecord.isReviewTextRevised == 'F') {
                this.loadReviewCommentMemoText();
            }
            this.getRequiredToolsGridList(this.critRecord);
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
        this.specificcriteriadomain.createNewDisable = false;
        this.specificcriteriadomain.saveDataDisable = this.specificcriteriadomain.modifiedCritRecord ? false : true;
        if (this.specificcriteriadomain.accessType != "E" || this.specificcriteriadomain.ipSetup.reqCritApproval == "F" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit)) {
            this.isScreenReadOnly = true;
            this.specificcriteriadomain.deleteDisable = true;
            if (this.specificcriteriadomain.accessType != "E") {
                this.specificcriteriadomain.createNewDisable = true;
            }
        }
    }

    dataChanged() {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.dataChangedParentClass();
        }
    }

    reviewTextUpdated() {
        this.critRecord.isReviewTextRevised = 'T';
        this.dataChanged();
    }

    loadReviewCommentMemoText() {
        var deferred = this.$q.defer();
        let memoTextReqDto = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.reviewCommentsMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            return this.specificCriteriaReviewService.getMemoText(memoTextReqDto)
                .then(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.reviewComment = data.memoHtml;
                        this.dataLoading = true;
                        this.critRecord.reviewText = this.reviewComment;
                    } else {
                        this.critRecord.reviewText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                });
        } else {
            this.critRecord.reviewText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    updateDomainCritObjectOnTabChange() {
        if (this.critRecord) {
            if (this.isDataModified && !this.isScreenReadOnly) {
                // this.assignBooleanFieldToStringProperty();
                this.specificcriteriadomain.modifiedCritRecord = this.critRecord;
            } else {
                this.specificcriteriadomain.modifiedCritRecord = this.specificcriteriadomain.modifiedCritRecord ? this.specificcriteriadomain.modifiedCritRecord : null;
            }
        }
    }

    readyForApproval() {
        this.critRecord.completedBy = this.userData.loginId;
        this.critRecord.isCompletedByModified = "T";
        this.isDataModified = true;
        this.saveRecord();
    }

    markAsApproved() {
        if (!this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp()) {
            this.critRecord.approvedBy = this.userData.loginId;
            this.critRecord.isApprovedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
        }
    }

    isLoginIdSameAsRevisedBy() {
        if (this.specificcriteriadomain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId) {
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            angular.element( '#specCriteriaReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInIPSetupApprGrp() {
        if (this.specificcriteriadomain.ipSetup.approvalGroup && (this.userData.approvalGroups.IP.indexOf(this.specificcriteriadomain.ipSetup.approvalGroup) == -1)) {
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.specificcriteriadomain.ipSetup.approvalGroup );
            angular.element( '#specCriteriaReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (  this.checkGoingToStateToSaveModifiedData() && (this.isDataModified || this.specificcriteriadomain.modifiedCritRecord )) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#specCriteriaReviewWarningModal' ).modal( 'show' );
                } else {
                    this.updateDomainCritObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 550;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.reviewTextUpdated();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.critRecord.reviewText',
            "readOnly": 'vm.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default SpecificCriteriaReviewController;
