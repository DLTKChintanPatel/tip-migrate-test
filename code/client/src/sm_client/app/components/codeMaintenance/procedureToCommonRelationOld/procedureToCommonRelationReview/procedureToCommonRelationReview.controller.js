// LINT_TAG FD44C3FA845D4945582D2A1EE08A0FEAA757E4E730EE293D2C50BA21BD2FAC6E
'use strict';
import $log from 'hlog';
import ProcedureToCommonRelationController from '../procedureToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ProcedureToCommonRelationReviewController extends ProcedureToCommonRelationController {
    constructor ( procedureToCommonRelationReviewService, dataService, proceduretocommonrelationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'procedureToCommonRelationReview', dataService, proceduretocommonrelationdomain, procedureToCommonRelationReviewService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.procedureToCommonRelationReviewService = procedureToCommonRelationReviewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.proceduretocommonrelationdomain = proceduretocommonrelationdomain;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "procedureToCommonRelationReview tip:logout" );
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
        this.critRecord = this.proceduretocommonrelationdomain.modifiedCritRecord ? angular.copy( this.proceduretocommonrelationdomain.modifiedCritRecord ) : angular.copy( this.proceduretocommonrelationdomain.selectedListRow );
        if ( this.critRecord ) {
            this.dateApproved = this.dateToFrmtDateDetailed(this.critRecord.dateApproved);
            this.dateCompleted = this.dateToFrmtDateDetailed(this.critRecord.dateCompleted);
            if ( this.critRecord.isReviewTextRevised == 'F' ) {
                this.loadReviewCommentMemoText();
            }
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.proceduretocommonrelationdomain.createNewDisable = false;
        this.proceduretocommonrelationdomain.saveDataDisable = this.proceduretocommonrelationdomain.modifiedCritRecord ? false : true;
        if ( this.proceduretocommonrelationdomain.accessType != "E" || this.proceduretocommonrelationdomain.ipSetup.reqCritApproval == "F" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.proceduretocommonrelationdomain.deleteDisable = true;
            if ( this.proceduretocommonrelationdomain.accessType != "E" ) {
                this.proceduretocommonrelationdomain.createNewDisable = true;
            }
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.proceduretocommonrelationdomain.createNewDisable = true;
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
            return this.procedureToCommonRelationReviewService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.dataLoading = true;
                        this.critRecord.reviewText = data.memoHtml;
                    } else {
                        this.critRecord.reviewText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.critRecord.reviewText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                this.proceduretocommonrelationdomain.modifiedCritRecord = this.critRecord;
            } else {
                this.proceduretocommonrelationdomain.modifiedCritRecord = this.proceduretocommonrelationdomain.modifiedCritRecord ? this.proceduretocommonrelationdomain.modifiedCritRecord : null;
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
        if ( this.proceduretocommonrelationdomain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId ) {
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            angular.element( '#procedureToCommonRelationReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInIPSetupApprGrp () {
        if ( this.proceduretocommonrelationdomain.ipSetup.approvalGroup && ( this.userData.approvalGroups.IP.indexOf( this.proceduretocommonrelationdomain.ipSetup.approvalGroup ) == -1 ) ) {
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.proceduretocommonrelationdomain.ipSetup.approvalGroup );
            angular.element( '#procedureToCommonRelationReviewWarningModal' ).modal( 'show' );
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.proceduretocommonrelationdomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#procedureToCommonRelationReviewWarningModal' ).modal( 'show' );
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
        let self1 = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 550;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self1.critRecord.isReviewTextRevised = 'T';
                    self1.dataChanged();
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

export default ProcedureToCommonRelationReviewController;