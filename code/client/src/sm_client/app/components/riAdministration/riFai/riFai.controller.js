// LINT_TAG D42090D7E95E4356FD279DBA7D5F61104585FA49ABAF0765C9D26D1A9C0CD8A2
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class RiFaiController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor ( name, dataService, rifaidomain, riFaiService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = rifaidomain;
        this.service = riFaiService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$state = $state;
        this.$scope = $scope;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        this.domain.allAttachmentBarSettings = [];

        this.activate();
    }

    activate () {
        $log.info( "RiFaiController activate" );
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
            this.validateSupplierAndGetSiteCodes();
        } else {
            this.domain.currentRecord = {};
        }

        //Get RiFAITransact
        let param1 = {
            "riFirstArticleId": this.domain.currentRecord.riFirstArticleId,
            "revision":         this.domain.currentRecord.revision,
            "businessUnit":     this.domain.currentRecord.businessUnit
        };
        this.dataService.getRiFaiTransact(param1).then( data => {
            $log.info( "getRiFaiTransact: ", data.data );
            if ( data.data.message ) {
                if ( this.vari[0][data.data.message] ) {
                    this.faiWarningMessage = this.vari[0][data.data.message];
                } else {
                    this.faiWarningMessage = data.data.message;
                }
                angular.element( '#warningFaiMess' ).modal( 'show' );
            } else {
                this.domain.currentRecord.riFAITransactList = data.data.riFAITransactList;
            }
        } );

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
        if ( this.$state.current.name != 'app.rifai.rifaiquery' && this.domain.userCanEdit &&
                this.domain.selectedRow && !this.domain.isNewRecord && !this.domain.currentModified) {
            return true;
        } else {
            return false;
        }
    }

    canSaveFai () {
        if ( this.$state.current.name == 'app.rifai.rifaiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && this.domain.currentModified ) {
            return true;
        } else {
            return false;
        }
    }

    canCancelFai () {
        if ( this.$state.current.name == 'app.rifai.rifaiinspect' && this.domain.getUserCanEdit() &&
                this.domain.currentRecord && ( this.domain.currentModified || this.domain.isNewRecord ) ) {
            return true;
        } else {
            return false;
        }
    }

    canViewAudits () {
        if ( this.$state.current.name != 'app.rifai.rifaiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    canDownload () {
        if ( this.$state.current.name != 'app.rifai.rifaiquery' && this.domain.selectedRow &&
                !this.domain.currentModified && !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowPrevFai () {
        if ( this.domain.gridResults.length > 0 && this.domain.riFaiListIdx > 0 &&
                this.$state.current.name != 'app.rifai.rifaiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    allowNextFai () {
        if ( this.domain.gridResults.length > 0 &&
                this.domain.riFaiListIdx < this.domain.gridResults.length - 1 &&
                this.$state.current.name != 'app.rifai.rifaiquery' && !this.domain.currentModified &&
                !this.domain.isNewRecord ) {
            return true;
        } else {
            return false;
        }
    }

    cancelFaiChanges () {
        $log.info( "cancelFaiChanges" );
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if ( !this.domain.selectedRow ) {
                this.domain.currentModified = false;
                this.domain.isNewRecord = false;
                this.$state.go( 'app.rifai.rifaiquery' );
            } else {
                this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
            }
        });
    }

    createFaiButton () {
        if ( this.$state.current.name == 'app.rifai.rifaiinspect' ) {
            if ( this.domain.currentModified ) {
                this.faiWarningMessage = this.vari[0].WARN_ON_NAVIGATION;
                this.faiYN = "createRecord";
                angular.element( '#warningMessFaiYesNo' ).modal( 'show' );
            } else {
                this.scope.$broadcast( 'FAI_NEW_RECORD' );
            }
        } else {
            this.domain.isNewRecord = true;
            this.domain.siteCodeList = [];
            this.$state.go( 'app.rifai.rifaiinspect' );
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
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            var self = this;
            self.domain.selectedRow.dateCompleted = self.dateToFrmtDate( self.domain.selectedRow.dateCompleted );
            self.domain.selectedRow.dateModified = self.dateToFrmtDate( self.domain.selectedRow.dateModified );
            self.domain.selectedRow.firstDate = self.dateToFrmtDate( self.domain.selectedRow.firstDate );
            self.domain.selectedRow.reviewDate = self.dateToFrmtDate( self.domain.selectedRow.reviewDate );

            self.dataService.deleteRiFAI( self.domain.selectedRow ).then( result => {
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
                    if ( fai.riFirstArticlePk ) {
                        //delete row from list, update idx if needed
                        let idx = self.domain.riFaiListData.findIndex( function ( element ) {
                            return element.riFirstArticlePk == fai.riFirstArticlePk;
                        } );
                        if ( idx > -1 ) {
                            self.domain.riFaiListData.splice( idx, 1 );
                            self.domain.riFaiListIdx = -1;
                            self.domain.selectedRow = null;
                            if ( self.domain.riFaiListData.length > 0 ) {
                                self.$state.go( 'app.rifai.rifailist' );
                            } else {
                                self.$state.go( 'app.rifai.rifaiquery' );
                            }
                        }
                    } else {
                        // we failed to delete for some reason...
                        self.faiWarningMessage = self.vari[0].DELETE_FAILED;
                        angular.element( '#warningFaiMess' ).modal( 'show' );
                    }
                }
            } );
        });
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
        this.domain.riFaiListIdx = 0;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    prevFai () {
        this.domain.riFaiListIdx--;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    nextFai () {
        this.domain.riFaiListIdx++;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    lastFai () {
        this.domain.riFaiListIdx = this.domain.gridResults.length - 1;
        this.domain.selectedRow = this.domain.gridResults[this.domain.riFaiListIdx];
        this.setCurrentRecordFromSelected();
        this.scope.$broadcast( 'FAI_RECORD_CHANGED' );
    }

    // Find Forms
    openPartFind () {
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].partNumber) {
            this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
        }
    }
    partNumberFindFormClickCancel () {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.supplierNumber) {
            this.domain.currentRecord.vnumber = selectedRow.supplierNumber;
        }
        angular.element('#supplierQuery').modal('hide');
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.currentRecord && this.domain.currentRecord.vnumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.currentRecord.vnumber
            };
            this.dataService.getSupplierName(params).then(data => {
                this.domain.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.domain.siteCodeList && this.domain.currentRecord.siteCode && this.domain.siteCodeList.indexOf(this.domain.currentRecord.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.domain.siteCodeList.sort();
            });
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.domain.currentRecord.businessUnit,
                "drilldownType":   type
            };
            showInfoDrilldown(this, caption, params);
        }
    }
}

export default RiFaiController;
