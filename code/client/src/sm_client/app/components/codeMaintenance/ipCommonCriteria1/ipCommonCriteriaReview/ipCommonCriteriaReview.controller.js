// LINT_TAG FA4C83A40539CAB549F2F15A7D7C48A3E9F26C0195EDA55C19B4C1938ACB6D8A
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class IpCommonCriteriaReviewController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaReviewService, dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'ipCommonCriteriaReview', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.ipCommonCriteriaReviewService = ipCommonCriteriaReviewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.ipcommoncriteriadomain = ipcommoncriteriadomain;

        var self = this;
        this.messageDialogBoxService =  messageDialogBoxService;
        $scope.$on( 'tip:logout', () => {
            $log.info( "ipCommonCriteriaReview tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.clear;
            self.loadDataOnScreen();
        } );

        this.isDataModified = false;
        // this.readyForApprDisable = false;
        // this.markAsApprDisable = false;
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.critRecord = !this.objectIsEmpty(this.ipcommoncriteriadomain.modifiedCritRecord) ? lodash.cloneDeep( this.ipcommoncriteriadomain.modifiedCritRecord ) : lodash.cloneDeep( this.ipcommoncriteriadomain.selectedListRow );
        if ( this.critRecord ) {
            this.dateApproved = this.dateToFrmtDateDetailed(this.critRecord.dateApproved);
            this.dateCompleted = this.dateToFrmtDateDetailed(this.critRecord.dateCompleted);

            if ( this.critRecord.isReviewTextRevised == 'F' ) {
                this.loadReviewCommentMemoText();
            } else {
                let reviewApprComments = (this.critRecord.reviewText) ? this.critRecord.reviewText : "";
                // $( "#reviewApprovalComments" ).html( reviewApprComments );
            }

            this.getRequiredToolsGridList(this.critRecord);
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.ipcommoncriteriadomain.createNewDisable = false;
        this.ipcommoncriteriadomain.saveDataDisable = this.ipcommoncriteriadomain.modifiedCritRecord ? false : true;
        if ( this.ipcommoncriteriadomain.accessType != "E" || this.ipcommoncriteriadomain.ipSetup.reqCritApproval == "F" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) || this.objectIsEmpty(this.ipcommoncriteriadomain.selectedListRow)) {
            this.isScreenReadOnly = true;
            // $( '#reviewApprovalComments' ).attr( 'contenteditable', !this.isScreenReadOnly );
            this.ipcommoncriteriadomain.deleteDisable = true;
            if ( this.ipcommoncriteriadomain.accessType != "E" ) {
                this.ipcommoncriteriadomain.createNewDisable = true;
            }
        }
    }

    reviewTextEdited() {
        this.critRecord.isReviewTextRevised = 'T';
        this.dataChanged();
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.ipcommoncriteriadomain.createNewDisable = true;
            this.dataChangedParentClass();
        }
    }

    loadReviewCommentMemoText () {
        var deferred = this.$q.defer();
        let memoTextReqDto = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.reviewCommentsMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.ipCommonCriteriaReviewService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.reviewComment = data.memoHtml;
                        this.dataLoading = true;
                        // $( "#reviewApprovalComments" ).html( this.reviewComment );
                        this.critRecord.reviewText = this.reviewComment;
                    } else {
                        // $( "#reviewApprovalComments" ).html( "" );
                        this.critRecord.reviewText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            // $( "#reviewApprovalComments" ).html( "" );
            this.critRecord.reviewText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                this.ipcommoncriteriadomain.modifiedCritRecord = this.critRecord;
            } else {
                this.ipcommoncriteriadomain.modifiedCritRecord = this.ipcommoncriteriadomain.modifiedCritRecord ? this.ipcommoncriteriadomain.modifiedCritRecord : null;
            }
        }
    }

    readyForApproval () {
        this.critRecord.completedBy = this.userData.loginId;
        this.critRecord.isCompletedByModified = "T";
        this.isDataModified = true;
        this.saveRecord();
    }

    markAsApproved () {
        if ( !this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp() ) {
            this.critRecord.approvedBy = this.userData.loginId;
            this.critRecord.isApprovedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
        }
    }

    isLoginIdSameAsRevisedBy () {
        if ( this.ipcommoncriteriadomain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId ) {
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            angular.element( '#ipCommonCriteriaReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInIPSetupApprGrp () {
        if ( this.ipcommoncriteriadomain.ipSetup.approvalGroup && ( this.userData.approvalGroups.IP.indexOf( this.ipcommoncriteriadomain.ipSetup.approvalGroup ) == -1 ) ) {
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.ipcommoncriteriadomain.ipSetup.approvalGroup );
            angular.element( '#ipCommonCriteriaReviewWarningModal' ).modal( 'show' );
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.ipcommoncriteriadomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#ipCommonCriteriaReviewWarningModal' ).modal( 'show' );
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
                    self.reviewTextEdited();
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

export default IpCommonCriteriaReviewController;