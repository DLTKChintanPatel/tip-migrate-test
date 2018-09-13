// LINT_TAG 7D5309AC3CA05EBB90421F8B6D0305F1AA0856BDD315B1D6967763AC5A23D33C
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterPartNumber extends ItemMasterController {
    constructor ( itemMasterPartNumberService, dataService, $state, itemmasterdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'itemMasterPartNumber', dataService, itemmasterdomain, itemMasterPartNumberService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterPartNumberService = itemMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state

        var self = this;



        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterPartNumber tip:logout" );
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

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            // self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.mslLevelArray =['','1','2','3','3a','4','5','5a','6'];

        this.itemmasterdomain.createNewDisable = false
        this.itemmasterdomain.deleteDisable = false

        this.isDataModified = false
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        if ( this.itemMasterRecord ) {
            this.critDate = this.dateToFrmtDateDetailed( this.itemMasterRecord.critDate );
            this.dateModified = this.itemMasterRecord.dateModified ? this.frmtDateToDate( this.itemMasterRecord.dateModified ) : null;
            this.updateHeaderInfo(this.itemMasterRecord)
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        // this.isToolNumberDisable = false;
        // this.isScreenReadOnly = false;
        // this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedCritRecord ? false : true;
        // if ( this.itemmasterdomain.accessType != "E" || ( this.itemMasterRecord && this.itemMasterRecord.businessUnit != this.userData.businessUnit ) ) {
        //     this.isScreenReadOnly = true;
        //     $('#instructionsMemo').attr('contenteditable',!this.isScreenReadOnly);
        //     this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly
        //     this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        //     this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly
        //     this.itemmasterdomain.deleteDisable = true
        //     if(this.itemmasterdomain.accessType != "E"){
        //         this.itemmasterdomain.createNewDisable = true
        //         this.itemmasterdomain.deleteDisable = true
        //     }
        // }
        // else if(this.itemmasterdomain.modifiedCritRecord){
        //     this.itemmasterdomain.createNewDisable = true
        //     this.itemmasterdomain.deleteDisable = true
        // }
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.itemMasterRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                this.itemMasterRecord.dateExpires = this.dateToFrmtDate( this.itemMasterRecord.dateExpires );
                this.itemmasterdomain.modifiedCritRecord = this.itemMasterRecord;
            }
            else{
                this.itemmasterdomain.modifiedCritRecord = this.itemmasterdomain.modifiedCritRecord? this.itemmasterdomain.modifiedCritRecord: null;
            }
        }
    }

    // assignBooleanFieldToStringProperty(){
    //     this.itemMasterRecord.prvntIfPriorCritIncmp = this.convertBooleanPropertiesToString(this.prvntIfPriorCritIncmp);
    //     this.itemMasterRecord.requireRevision = this.convertBooleanPropertiesToString(this.requireRevision);
    //     this.itemMasterRecord.firstarticle = this.convertBooleanPropertiesToString(this.firstarticle);
    //     this.itemMasterRecord.rework = this.convertBooleanPropertiesToString(this.rework);
    //     this.itemMasterRecord.engineering = this.convertBooleanPropertiesToString(this.engineering);
    //     this.itemMasterRecord.lotByLot =  this.convertBooleanPropertiesToString(this.lotByLot);
    //     this.itemMasterRecord.measurementReq = this.convertBooleanPropertiesToString(this.measurementReq);
    //     this.itemMasterRecord.allowAttributeSpecs = this.convertBooleanPropertiesToString(this.allowAttributeSpecs);
    //     this.itemMasterRecord.toolNumbersRequired = this.convertBooleanPropertiesToString(this.toolNumbersRequired);
    // }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true
        }
    }

    createNewCrit (isFromCopyHeader) {
        // this.itemmasterdomain.recordCreationInProcess = true;
        // if(isFromCopyHeader){
        //     this.itemmasterdomain.headerDisable = true
        // }
        // this.itemmasterdomain.deleteDisable = true;
        // this.itemmasterdomain.createNewDisable = true;
        // this.itemMasterRecord = {};
        // this.itemMasterRecord.measurementType = "A";
        // this.itemMasterRecord.planCode = this.itemmasterdomain.ipSetup.sampMthdDflt ? this.itemmasterdomain.ipSetup.sampMthdDflt : "";
        // this.itemMasterRecord.aql = this.itemmasterdomain.ipSetup.aqlDflt ? this.itemmasterdomain.ipSetup.aqlDflt : "";
        // this.itemMasterRecord.inspectionLevel = this.itemmasterdomain.ipSetup.inspLevelDflt ? this.itemmasterdomain.ipSetup.inspLevelDflt : "";
        // this.itemMasterRecord.units2 = this.itemmasterdomain.ipSetup.defUnits ? this.itemmasterdomain.ipSetup.defUnits : "";
        // this.itemMasterRecord.classification = this.itemmasterdomain.ipSetup.dfltClassification ? this.itemmasterdomain.ipSetup.dfltClassification : "";
        // this.itemMasterRecord.firstarticle = this.itemmasterdomain.ipSetup.dfltFirstarticle == "T" ? "T" : "F";
        // this.itemMasterRecord.lotByLot = this.itemmasterdomain.ipSetup.dfltLotByLot == "T" ? "T" : "F";
        // this.itemMasterRecord.rework = this.itemmasterdomain.ipSetup.dfltRework == "T" ? "T" : "F";
        // this.itemMasterRecord.engineering = this.itemmasterdomain.ipSetup.dfltEngineering == "T" ? "T" : "F";
        // this.itemMasterRecord.partNumber = this.getPartNumberBasedOnState();
        // this.itemMasterRecord.operationCode = null;
        // this.itemMasterRecord.processCode = null;
        // this.itemMasterRecord.customerNumber = null;
        // this.itemMasterRecord.preloadQtyType = "1";
        // this.itemMasterRecord.forceCompReplacementCount = 0;
        // this.itemMasterRecord.attachmentGrpViewable = 0;
        // this.itemMasterRecord.attachmentGrp = 0;
        // this.itemMasterRecord.attachmentGrpTemplate = 0;
        // this.itemMasterRecord.toolNumbersRequired = "F";
        // this.itemMasterRecord.minimumNumberToolsRequired = 0;
        // this.itemMasterRecord.allowAttributeSpecs = "F";
        // this.itemMasterRecord.requireRevision = "F";
        // this.itemMasterRecord.isReviewTextRevised = "F";
        // this.itemMasterRecord.prvntIfPriorCritIncmp = "F";
        // this.itemMasterRecord.ipCriteriaPk = 0;
        // this.itemMasterRecord.critSn = 0;
        // this.itemMasterRecord.measurementReq = "F";
        // this.itemMasterRecord.businessUnit = this.userData.businessUnit;
        // this.itemMasterRecord.periodType = "N";
        // this.itemMasterRecord.accountability = "C";
        // this.itemMasterRecord.critStatus = this.getCritStatusBasedOnParams();
        // this.itemMasterRecord.toleranceType = "T";
        // this.itemMasterRecord.dateExpires = null;
        // this.dateExpires = null;
        // this.itemMasterRecord.critDate = null;
        // this.critDate = null;
        // this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        // this.instructionAttachSettings.attachmentGrp = 0;
        // this.visibleAttachmentSettings.attachmentGrp = 0;
        // this.isToolNumberDisable = true;
        // if(isFromCopyHeader){
        //     this.copyHeaderFromCurrentRecord();
        // }

        // this.updateHeaderInfo( this.itemMasterRecord );
        // this.dataChanged();
    }
    

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // if ( this.checkGoingToStateToSaveModifiedData()  && (this.isDataModified || this.itemmasterdomain.modifiedCritRecord )) {
                //     event.preventDefault();
                //     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                //     angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
                // } else {
                //     this.updateDomainCritObjectOnTabChange();
                // }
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

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
            default:
                break;
        }
        this.okExecute = null;
    }

}

export default ItemMasterPartNumber;
