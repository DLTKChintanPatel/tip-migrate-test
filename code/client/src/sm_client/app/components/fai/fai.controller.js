// LINT_TAG C4AAECAFFAB19021B6AF62043FADD24F2824EA0C35AAB2ECD8B896D5D7405D41
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';

class FaiController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor ( name, dataService, faidomain, faiservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = faidomain;
        this.service = faiservice;

        this.$state = $state;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        this.activate();
    }

    activate () {
        $log.info( "FaiController activate" );
        super.activate();
    }

    clickFaiWarningYes () {
        angular.element( '#warningMessFaiYesNo' ).modal( 'hide' );
        switch ( this.faiYN ) {
            case "deleteRecord":
                this.deleteRecord();
                break;
            case "createRecord":
                this.domain.currentModified = false;
                this.createFaiButton();
                break;
            default:
                break;
        }
        this.faiYN = "";
    }

    clickFaiWarningNo () {
        angular.element( '#warningMessFaiYesNo' ).modal( 'hide' );
        switch ( this.faiYN ) {
            default:
                break;
        }
        this.faiYN = "";
    }

    canCreateFai () {
        if ( this.domain.userCanEdit && !this.domain.isNewRecord && !this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    setCurrentRecordFromSelected () {
        if ( this.domain.selectedRow ) {
            this.domain.currentRecord = angular.copy( this.domain.selectedRow );
        } else {
            this.domain.currentRecord = {};
        }
        // handle dates
        let sr = this.domain.selectedRow;
        let cr = this.domain.currentRecord;
        if ( sr && sr.firstDate ) {
            cr.firstDate = new Date( sr.firstDate );
        }
        if ( sr && sr.dateModified ) {
            cr.dateModified = new Date( sr.dateModified );
        }
        if ( sr && sr.reviewDate ) {
            cr.reviewDate = new Date( sr.reviewDate );
        }
        if ( sr && sr.dateCompleted ) {
            cr.dateCompleted = new Date( sr.dateCompleted );
        }
        if ( sr && sr.configEffectiveDate ) {
            cr.configEffectiveDate = new Date( sr.configEffectiveDate );
        }
        this.currentModified = false;
        this.isNewRecord = false;
    }

    canDeleteFai () {
        if ( this.$state.current.name != 'app.fai.faiquery' && this.domain.userCanEdit &&
                this.domain.selectedRow && !this.domain.isNewRecord && !this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canSaveFai () {
        if ( this.$state.current.name == 'app.fai.faiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canCancelFai () {
        if ( this.$state.current.name == 'app.fai.faiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord &&
                ( this.domain.currentModified || this.domain.isNewRecord ) ) {
            return true;
        } else {
            return false;
        }
    }

    canViewAudits () {
        if ( this.$state.current.name != 'app.fai.faiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    canDownload () {
        if ( this.$state.current.name != 'app.fai.faiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowPrevFai () {
        if ( this.domain.gridResults.length > 0 && this.domain.faiListIdx > 0 &&
                this.$state.current.name != 'app.fai.faiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowNextFai () {
        if ( this.domain.gridResults.length > 0 &&
                this.domain.faiListIdx < this.domain.gridResults.length - 1 &&
                this.$state.current.name != 'app.fai.faiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    cancelFaiChanges () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( "cancelFaiChanges" );
            if ( !this.domain.selectedRow ) {
                this.domain.currentModified = false;
                this.domain.isNewRecord = false;
                this.$state.go( 'app.fai.faiquery' );
            } else {
                this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
            }
        });
    }

    createFaiButton () {
        if ( this.$state.current.name == 'app.fai.faiinspect' ) {
            if ( this.domain.currentModified ) {
                this.faiWarningMessage = this.vari[0].WARN_ON_NAVIGATION;
                this.faiYN = "createRecord";
                angular.element( '#warningMessFaiYesNo' ).modal( 'show' );
            } else {
                this.scope.$broadcast( 'FAI_NEW_RECORD' );
            }
        } else {
            this.domain.isNewRecord = true;
            this.$state.go( 'app.fai.faiinspect' );
        }
    }

    deleteFaiButton () {
        // confirm delete
        this.faiWarningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.faiYN = "deleteRecord";
        angular.element( '#warningMessFaiYesNo' ).modal( 'show' );

        //?? should maybe just call delete from here.
    }

    deleteRecord () {
        $log.info( "deleteRecord" );
        var self = this;
        this.dataService.deleteFirstReceipt( this.domain.selectedRow ).then( result => {
            $log.info( "deleteRecord", result );
            if ( result.data.message ) {
                if ( self.vari[0][result.data.message] ) {
                    self.faiWarningMessage = self.vari[0][result.data.message];
                } else {
                    self.faiWarningMessage = result.data.message;
                }
                angular.element( '#warningFaiMess' ).modal( 'show' );
            } else {
                let fai = result.data;
                if ( fai.ipFirstReceiptPk ) {
                    //delete row from list, update idx if needed
                    let idx = this.domain.faiListData.findIndex( function ( element ) {
                        return element.ipFirstReceiptPk == fai.ipFirstReceiptPk;
                    } );
                    if ( idx > -1 ) {
                        self.domain.faiListData.splice( idx, 1 );
                        self.domain.faiListIdx = -1;
                        self.domain.selectedRow = null;
                        if ( self.domain.faiListData.length > 0 ) {
                            this.$state.go( 'app.fai.failist' );
                        } else {
                            this.$state.go( 'app.fai.faiquery' );
                        }
                    }
                } else {
                    // we failed to delete for some reason...
                    self.faiWarningMessage = self.vari[0].DELETE_FAILED;
                    angular.element( '#warningFaiMess' ).modal( 'show' );
                }
            }
        } );
    }

    saveFaiChanges () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast( 'FAI_SAVE_RECORD' );
        });
    }

    downloadReport () {
        $log.info( "downloadReport" );
    }

    firstFai () {
        this.domain.faiListIdx = 0;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    prevFai () {
        this.domain.faiListIdx--;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    nextFai () {
        this.domain.faiListIdx++;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    lastFai () {
        this.domain.faiListIdx = this.domain.gridResults.length - 1;
        this.domain.selectedRow = this.domain.gridResults[this.domain.faiListIdx];
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }
}

export default FaiController;