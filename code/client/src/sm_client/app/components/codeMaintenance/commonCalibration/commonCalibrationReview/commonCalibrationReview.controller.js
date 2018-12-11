// LINT_TAG ADC42C52511B27B081531FA3A90DF4EC9D2850CB372AF713EAD04AFC184BB337
'use strict';
import $log from 'hlog';
import CommonCalibrationController from '../commonCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class CommonCalibrationReviewController extends CommonCalibrationController {
    constructor ( commonCalibrationReviewService, dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'commonCalibrationReview', dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.commonCalibrationReviewService = commonCalibrationReviewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.commoncalibrationdomain = commoncalibrationdomain;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "commonCalibrationReview tip:logout" );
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

        $( '#reviewApprovalComments' ).on( "DOMSubtreeModified", function () {
            console.log( "DOMSubtreeModified: reviewApprovalComments" );
            if ( !self.dataLoading ) {
                self.critRecord.isReviewTextRevised = 'T';
                self.critRecord.reviewText = $( "#reviewApprovalComments" ).html();
                self.dataChanged();
            }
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
        this.critRecord = this.commoncalibrationdomain.modifiedCritRecord ? angular.copy( this.commoncalibrationdomain.modifiedCritRecord ) : angular.copy( this.commoncalibrationdomain.selectedListRow );
        if ( this.critRecord ) {
            this.dateApproved = this.dateToFrmtDateDetailed(this.critRecord.dateApproved);
            this.dateCompleted = this.dateToFrmtDateDetailed(this.critRecord.dateCompleted);
            if ( this.critRecord.isReviewTextRevised == 'F' ) {
                this.loadReviewCommentMemoText();
            } else {
                $( "#reviewApprovalComments" ).html( this.critRecord.reviewText );
            }
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.commoncalibrationdomain.createNewDisable = false;
        this.commoncalibrationdomain.saveDataDisable = this.commoncalibrationdomain.modifiedCritRecord ? false : true;
        if ( this.commoncalibrationdomain.accessType != "E" || this.commoncalibrationdomain.ipSetup.reqCritApproval == "F" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            $( '#reviewApprovalComments' ).attr( 'contenteditable', !this.isScreenReadOnly );
            this.commoncalibrationdomain.deleteDisable = true;
            if ( this.commoncalibrationdomain.accessType != "E" ) {
                this.commoncalibrationdomain.createNewDisable = true;
            }
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.commoncalibrationdomain.createNewDisable = true;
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
            return this.commonCalibrationReviewService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.reviewComment = data.memoHtml;
                        this.dataLoading = true;
                        $( "#reviewApprovalComments" ).html( this.reviewComment );
                        this.critRecord.reviewText = this.reviewComment;
                    } else {
                        $( "#reviewApprovalComments" ).html( "" );
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            $( "#reviewApprovalComments" ).html( "" );
            deferred.resolve();
        }

        return deferred.promise;
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                this.commoncalibrationdomain.modifiedCritRecord = this.critRecord;
            } else {
                this.commoncalibrationdomain.modifiedCritRecord = this.commoncalibrationdomain.modifiedCritRecord ? this.commoncalibrationdomain.modifiedCritRecord : null;
            }
        }
    }

    readyForApproval () {
        if ( !this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp() ) {
            this.critRecord.completedBy = this.userData.loginId;
            this.critRecord.isCompletedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
        }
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
        if ( this.commoncalibrationdomain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId ) {
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            angular.element( '#commonCalibrationReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInIPSetupApprGrp () {
        if ( this.commoncalibrationdomain.ipSetup.approvalGroup && ( this.userData.approvalGroups.IP.indexOf( this.commoncalibrationdomain.ipSetup.approvalGroup ) == -1 ) ) {
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.commoncalibrationdomain.ipSetup.approvalGroup );
            angular.element( '#commonCalibrationReviewWarningModal' ).modal( 'show' );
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.commoncalibrationdomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#commonCalibrationReviewWarningModal' ).modal( 'show' );
                } else {
                    this.updateDomainCritObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CommonCalibrationReviewController;