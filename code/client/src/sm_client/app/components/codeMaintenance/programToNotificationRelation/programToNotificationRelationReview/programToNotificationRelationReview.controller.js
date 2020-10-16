// LINT_TAG 9B912B2BDBD471DC69ED50423864B1D14E225310AB56AC8778E18540FFD2D1DE
'use strict';
import $log from 'hlog';
import ProgramToNotificationRelationController from '../programToNotificationRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ProgramToNotificationRelationReviewController extends ProgramToNotificationRelationController {
    constructor ( programToNotificationRelationReviewService, dataService, programtonotificationrelationdomain, programToNotificationRelationService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'programToNotificationRelationReview', dataService, programtonotificationrelationdomain, programToNotificationRelationService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.programToNotificationRelationReviewService = programToNotificationRelationReviewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.programtonotificationrelationdomain = programtonotificationrelationdomain;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "programToNotificationRelationReview tip:logout" );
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
        this.critRecord = this.programtonotificationrelationdomain.modifiedCritRecord ? angular.copy( this.programtonotificationrelationdomain.modifiedCritRecord ) : angular.copy( this.programtonotificationrelationdomain.selectedListRow );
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
        this.programtonotificationrelationdomain.createNewDisable = false;
        this.programtonotificationrelationdomain.saveDataDisable = this.programtonotificationrelationdomain.modifiedCritRecord ? false : true;
        if ( this.programtonotificationrelationdomain.accessType != "E" || this.programtonotificationrelationdomain.ipSetup.reqCritApproval == "F" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.programtonotificationrelationdomain.deleteDisable = true;
            if ( this.programtonotificationrelationdomain.accessType != "E" ) {
                this.programtonotificationrelationdomain.createNewDisable = true;
            }
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.programtonotificationrelationdomain.createNewDisable = true;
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
            return this.programToNotificationRelationReviewService.getMemoText( memoTextReqDto )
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
                this.programtonotificationrelationdomain.modifiedCritRecord = this.critRecord;
            } else {
                this.programtonotificationrelationdomain.modifiedCritRecord = this.programtonotificationrelationdomain.modifiedCritRecord ? this.programtonotificationrelationdomain.modifiedCritRecord : null;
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
        if ( this.programtonotificationrelationdomain.ipSetup.reqApprovalDiff == "T" && this.critRecord.whoModified == this.userData.loginId ) {
            this.warningMessage = this.vari[0].CRITERIA_CANNOT_BE_REVISED_AND_APPROVED_BY_THE_SAME_PERSON;
            angular.element( '#programToNotificationRelationReviewWarningModal' ).modal( 'show' );
            return true;
        }
        return false;
    }

    isLoginIdApprGrpInIPSetupApprGrp () {
        if ( this.programtonotificationrelationdomain.ipSetup.approvalGroup && ( this.userData.approvalGroups.IP.indexOf( this.programtonotificationrelationdomain.ipSetup.approvalGroup ) == -1 ) ) {
            this.warningMessage = this.vari[0].YOU_DO_NOT_BELONG_TO_THE_APPROVAL_GROUP_AS_REQUIRED_IN_THE_SETUP_PARAMETERS;
            this.warningMessage = this.warningMessage.replace( "%1%", this.programtonotificationrelationdomain.ipSetup.approvalGroup );
            angular.element( '#programToNotificationRelationReviewWarningModal' ).modal( 'show' );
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.programtonotificationrelationdomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#programToNotificationRelationReviewWarningModal' ).modal( 'show' );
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
                    self.critRecord.isReviewTextRevised = 'T';
                    self.dataChanged();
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

export default ProgramToNotificationRelationReviewController;