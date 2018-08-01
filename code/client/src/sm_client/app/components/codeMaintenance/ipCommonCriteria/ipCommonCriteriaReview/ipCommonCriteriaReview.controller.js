// LINT_TAG AB5DB8E9A9D8A371FA1029666F23A3F4C8A606772C573F31EDA84976AB305569
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class IpCommonCriteriaReviewController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaReviewService, dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipCommonCriteriaReview', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.ipCommonCriteriaReviewService = ipCommonCriteriaReviewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.ipcommoncriteriadomain = ipcommoncriteriadomain;

        var self = this;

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
            self.updateDomainCritObject();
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
        this.critRecord = this.ipcommoncriteriadomain.modifiedCritRecord ? angular.copy( this.ipcommoncriteriadomain.modifiedCritRecord ) : angular.copy( this.ipcommoncriteriadomain.selectedListRow );
        if ( this.critRecord ) {
            console.log( `this.critRecord.isReviewTextRevised: ${JSON.stringify( this.critRecord.isReviewTextRevised )}` );
            // this.dateApproved = this.frmtDateToDate(this.critRecord.dateApproved);
            // this.dateCompleted = this.frmtDateToDate(this.critRecord.dateCompleted);
            if ( !this.critRecord.isReviewTextRevised || this.critRecord.isReviewTextRevised == 'F' ) {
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
        this.ipcommoncriteriadomain.createNewDisable = true;
        this.ipcommoncriteriadomain.saveDataDisable = this.ipcommoncriteriadomain.modifiedCritRecord ? false : true;
        if ( this.userData.menuAccessMap.IPfrmIpInspect4.accessType == "V" || this.ipcommoncriteriadomain.ipSetup.reqCritApproval == "F" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            $( '#reviewApprovalComments' ).attr( 'contenteditable', !this.isScreenReadOnly );
            this.ipcommoncriteriadomain.deleteDisable = true;
            if ( this.userData.menuAccessMap.IPfrmIpInspect4.accessType == "V" ) {
                this.ipcommoncriteriadomain.createNewDisable = true;
            }
        }
        this.updateButtons();
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.ipcommoncriteriadomain.saveDataDisable = false;
            this.ipcommoncriteriadomain.createNewDisable = true;
            this.ipcommoncriteriadomain.deleteDisable = true;
            this.updateButtons();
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

        console.log( `reviewCommentsMtsn: ${this.critRecord.reviewCommentsMtsn}` );

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.ipCommonCriteriaReviewService.getMemoText( memoTextReqDto )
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

    updateDomainCritObject () {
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
        if ( !this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp() ) {
            this.critRecord.dateCompleted = this.dateToFrmtDate( new Date() );
            this.critRecord.completedBy = this.userData.loginId;
            this.critRecord.critStatus = 'W';
            this.critRecord.isCompletedByModified = "T";
            this.isDataModified = true;
            this.saveRecord();
        }
    }

    markAsApproved () {
        if ( !this.isLoginIdSameAsRevisedBy() && !this.isLoginIdApprGrpInIPSetupApprGrp() ) {
            this.critRecord.dateApproved = this.dateToFrmtDate( new Date() );
            this.critRecord.approvedBy = this.userData.loginId;
            this.critRecord.critStatus = 'A';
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
                if ( ( super.getGoingToState().includes( "app.ipcommoncriteria.ipcommoncriterialist" ) || super.getGoingToState().includes( "app.ipcommoncriteria.ipcommoncriteriaquery" ) )
                        && this.isDataModified ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#ipCommonCriteriaReviewWarningModal' ).modal( 'show' );
                } else {
                    this.updateDomainCritObject();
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

export default IpCommonCriteriaReviewController;
