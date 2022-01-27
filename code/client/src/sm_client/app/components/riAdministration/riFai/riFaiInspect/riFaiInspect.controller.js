// LINT_TAG D68114633D13291175E9E0F583D4369956D4185C19B3869981904DA3DFA9F264
'use strict';
import $log from 'hlog';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../../common/standardTextFindForm/standardTextFindForm.controller';

import RiFaiController from '../riFai.controller';

class RiFaiInspectController extends RiFaiController {
    constructor ( riFaiInspectService, dataService, $state, rifaidomain, $stateParams, $q, $scope, $timeout ) {
        super( 'riFaiInspect', dataService, rifaidomain, riFaiInspectService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;
        this.gridContainer = this.enums.RI_FAI_LIST_GRID_CONTAINER;
        this.riFaiTraceListGridName = this.enums.RI_FAI_LIST_GRID_GENERIC_NAME;
        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.currentRecord.riFAITransactList,
            "paginate": false
        } );
        if ( this.domain.isNewRecord ) {
            this.userCanEdit = this.domain.userCanEdit;
        } else {
            this.userCanEdit = this.domain.getUserCanEdit();
        }
        this.userViewOnly = !this.userCanEdit;

        this.turnOffPartRev = this.domain.riSetup.ignorePartRev == 'T' ? true : false;
        this.turnOffComplete = this.domain.riPwAdmin.allowCheckFaiRecComplete != 'T' ? true : false;

        this.opCodeRequired = this.domain.opCodeRequired;
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;

        this.setSelections();

        this.activate();
        var self = this;
        $scope.$on( 'FAI_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on( 'FAI_NEW_RECORD', function () {
            self.newRecord( self );
        } );

        $scope.$on( 'FAI_SAVE_RECORD', function () {
            self.saveRecord( self );
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "riFaiInspect tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    activate () {
        this.riFaiTraceListGridConfig = this.getListGridConfig( this.vari[0] );
        if ( this.domain.isNewRecord ) {
            this.newRecord( this );
        } else {
            this.initAttachmentBars();
            this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
            this.getFaiScope();
        }
    }

    getListGridConfig ( lang ) {
        //var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.service.getFaiTraceListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            //var dataGrid = getGridInstance( this.gridContainer );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.riFaiTraceListGridName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.riFaiTraceListGridName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getFaiScope () {
        if ( this.domain.currentRecord.faiScopeMtsn && this.domain.currentRecord.faiScopeMtsn > 0 && !this.domain.currentRecord.faiScope ) {
            let params = {};
            params.moduleType = "RI";
            params.rStatus = "A";
            params.mtsn = this.domain.currentRecord.faiScopeMtsn;
            params.businessUnit = this.domain.currentRecord.businessUnit;

            let self = this;
            this.service.getMemoText( params ).then( data => {
                $log.info( "getMemoText: ", data );
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.domain.currentRecord.faiScope = data.text;
                    self.domain.selectedRow.faiScope = data.text;
                }
            } );
        }
    }

    newRecord ( self ) {
        self.domain.setCurrentRecordToNew();
        self.setSelections();
        if (this.domain.riSetup) {
            this.domain.currentRecord.partRevision = this.domain.riSetup.substPartRev;
        }
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        self.initAttachmentBars();
        this.domain.setCurrentModified();
    }

    initAttachmentBars () {
        this.faiScopeAttachSettings = {
            "isViewOnly":          this.userViewOnly,
            "moduleType":          "RI",
            "canInsertAttachment": !this.userViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.faiScopeAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.faiScopeAttachSettings ];
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.currentModified ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.isNewRecord ) {
                    //this.unlockAudit();
                }
                doLogout = false;
                break;
            case "tip:download":
                // if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                //     this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                //     doLogout = false;
                // }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                //this.unlockAudit( true );
                doLogout = true;
                break;
        }
        return doLogout;
    }

    setSelections () {
        this.domain.currentRecord.partTypeChoice = [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ];
        this.domain.currentRecord.faiTypeChoice = [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ];
    }

    changeSelectedRow () {
        let self = this;
        this.setCurrentRecordFromSelected();
        this.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.getFaiScope();
        this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
        setTimeout(function () {
            self.domain.currentModified = false;
            self.domain.isNewRecord = false;
        }, 250);
    }

    saveFaiScopeAttachments ( attachmentGrp ) {
        $log.info( "saveFaiScopeAttachments: ", attachmentGrp );
        this.domain.currentRecord.faiScopeAttachGrp = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
        this.valChanged();
    }

    assignViewDataSources ( criticalView, eventView, mfgView, customerView, standardView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( eventView );
        this.assignUILayoutDataSources( mfgView );
        this.assignUILayoutDataSources( customerView );
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    completeChanged () {
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.lookUpUIElementById.review.isDisabled = this.noReview;
        if ( !this.domain.currentRecord.completedBy ) {
            this.domain.currentRecord.completedBy = this.userData.loginId;
        }
        this.valChanged();
    }

    saveRecord ( self ) {
        // validate required fields
        if ( self.validateRecord( self ) ) {
            $log.info( "saveRecord" );

            if (self.domain.isNewRecord && self.domain.currentRecord.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', self.domain.currentRecord.partNumber);
            }
            if (self.domain.isNewRecord && self.domain.currentRecord.vnumber) {
                this.dataService.addMRUEntry('supplierMRU', self.domain.currentRecord.vnumber);
            }

            let param = angular.copy(self.domain.currentRecord);
            //Convert date object into mm/dd/yyyy format
            param.dateCompleted = this.dateToFrmtDate( self.domain.currentRecord.dateCompleted );
            param.dateModified = this.dateToFrmtDate( self.domain.currentRecord.dateModified );
            param.firstDate = this.dateToFrmtDate( self.domain.currentRecord.firstDate );
            param.reviewDate = this.dateToFrmtDate( self.domain.currentRecord.reviewDate );
            if (this.domain.currentRecord.faiComplete == "true" || this.domain.currentRecord.faiComplete == 'T') {
                param.faiComplete = 'T';
            } else {
                param.faiComplete = 'F';
            }

            // save
            if ( self.domain.isNewRecord ) {
                // new record
                self.service.riFaiSaveUpdate( param ).then( data => {
                    $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        self.domain.riFaiListData.push( data );
                        self.domain.riFaiListIdx = -1;
                        self.domain.isNewRecord = false;
                        self.domain.currentModified = false;
                        self.domain.selectedRow = data;
                        self.setCurrentRecordFromSelected();
                        // self.domain.currentRecord = {};
                        // self.$state.go( 'app.rifai.rifailist' );
                    }
                } );
            } else {
                // existing record
                if ( self.domain.currentRecord.faiScope != self.domain.selectedRow.faiScope ) {
                    self.domain.currentRecord.isFaiScopeTextRevised = 'T';
                    param.isFaiScopeTextRevised = 'T';
                }
                this.service.riFaiSaveUpdate( param ).then( data => {
                    $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        // copy to selectedRow
                        angular.copy( data, self.domain.selectedRow );
                        self.domain.currentRecord = data;
                        self.changeSelectedRow();
                    }
                } );
            }
            self.domain.currentRecord.dateCompleted = this.frmtDateToDate( self.domain.currentRecord.dateCompleted );
            self.domain.currentRecord.dateModified = this.frmtDateToDate( self.domain.currentRecord.dateModified );
            self.domain.currentRecord.firstDate = this.frmtDateToDate( self.domain.currentRecord.firstDate );
            self.domain.currentRecord.reviewDate = this.frmtDateToDate( self.domain.currentRecord.reviewDate );
        }
    }

    validateRecord ( self ) {
        $log.info( "validateRecord" );
        let res = true;

        if ( !this.domain.currentRecord.partNumber ) {
            self.warningMessage = self.vari[0].PARTNUM_REQUIRED;
            self.focusId = "partNumber";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.riSetup.ignorePartRev != 'T' && !this.domain.currentRecord.partRevision ) {
            self.warningMessage = self.vari[0].PARTREV_REQUIRED;
            self.focusId = "partRevision";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( !this.domain.currentRecord.faiType ) {
            self.warningMessage = self.vari[0].FAITYPE_REQUIRED;
            self.focusId = "faiType";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( !this.domain.currentRecord.partType ) {
            self.warningMessage = self.vari[0].PARTTYPE_REQUIRED;
            self.focusId = "partType";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.opCodeRequired && !this.domain.currentRecord.operationCode ) {
            self.warningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
            self.focusId = "operationCode";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.currentRecord.faiType == 'P' && !this.domain.currentRecord.reason ) {
            self.warningMessage = self.vari[0].PARTIALREASON_REQUIRED;
            self.focusId = "reason";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.currentRecord.forceFiOnNextR == 'T' && !this.domain.currentRecord.reasonForReactivation ) {
            self.warningMessage = self.vari[0].ENTER_REASON_FOR_REACTIVATION;
            self.focusId = "reasonForReactivation";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }

        return res;
    }

    warningClickOk () {
        this.doFocus();
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            if ( this.vari[0][message] ) {
                this.warningMessage = this.vari[0][message];
            } else {
                this.warningMessage = message;
            }
            angular.element( '#warningMess' ).modal( 'show' );
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.domain.currentRecord.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    self.validData = false;
                    self.lookUpUIElementById[key].drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.lookUpUIElementById[key].displayLabelID;
                    errorMsg += ( str.replace( "%1%", self.vari[0][dkey] ) + '\n' );
                    if ( self.focusId == "" ) {
                        self.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.savedDataWarningMsgs != [] ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.savedDataWarningMsgs.length ) {
            let key = this.savedDataWarningMsgs[0][0];
            let ekey = this.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj()[key].displayLabelID;

            this.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningMessage = createWarningMessage.replace( "%1%", this.vari[0][dkey] );
            angular.element( '#warningMessYesNo' ).modal( 'show' );
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveRecord( this );
            return true;
        }
    }

    clickWarningYes () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            case "clearReview":
                this.clearReview();
                break;
            case "setReview":
                this.setReview();
                break;
            default: {
                var self = this;
                let index = this.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == self.focusId;
                } );

                if ( index > -1 ) {
                    this.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.currentRecord.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
        this.ynSelect = "";
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            case "clearReview":
                this.clearReview();
                break;
            case "setReview":
                this.setReview();
                break;
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    changeState () {
        this.domain.currentModified = false;
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        this.$scope.$broadcast('FAI_RECORD_CHANGED');
        if ( this.goingToStateWithoutSaving ) {
            this.$state.go( this.goingToStateWithoutSaving, {} );
        }
    }

    doReview () {
        $log.info( "doReview" );
        if ( this.domain.currentRecord.reviewedBy ) {
            this.warningMessage = this.vari[0].FAI_UNREVIEW_QUESTION;
            this.ynSelect = "clearReview";
        } else {
            this.warningMessage = this.vari[0].FAI_REVIEW_QUESTION;
            this.ynSelect = "setReview";
        }
        angular.element( '#warningMessYesNo' ).modal( 'show' );
    }

    clearReview () {
        this.domain.currentRecord.reviewedBy = null;
        this.domain.currentRecord.reviewDate = null;
        this.valChanged();
    }

    setReview () {
        this.domain.currentRecord.reviewedBy = this.userData.loginId;
        this.dataService.getCurrentDBTime().then( result => {
            this.domain.currentRecord.reviewDate = new Date( result.data.currentDate );
            this.valChanged();
        } );
    }

    openStandardRemarks () {
        $log.info( "openStandardRemarks" );
    }

    openPartFind () {
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.partNumber != selectedRows[0].partNumber ) {
            this.valChanged();
        }
        this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
    }
    partNumberFindFormClickCancel () {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openWorkOrderFind () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this, traceMethod, forcedPartNumber );
    }
    selectWorkOrderFind ( selectRow ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if ( this.domain.currentRecord.workOrder != selectRow.workOrder ) {
            this.valChanged();
        }
        this.domain.currentRecord.workOrder = selectRow.workOrder;
    }
    workOrderFindFormClickCancel () {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.appliesTo = [ "APPLIES_TO_IP" ];
        angular.element( '#OperationFind' ).modal( 'show' );
        openOperationFindForm( this, findFormParams );
    }
    selectOperationFind ( selectRow ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if ( this.domain.currentRecord.operationCode != selectRow[0].operationCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.operationCode = selectRow[0].operationCode;
    }

    openFactoryFind () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "IP" );
    }
    factoryFindFormGridClickOK ( selectedRows ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.factoryCode != selectedRows[0].factoryCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.factoryCode = selectedRows[0].factoryCode;
    }
    factoryFindFormClickCancel () {
        angular.element( '#factoryQuery' ).modal( 'hide' );
    }

    openLoginFind () {
        angular.element( '#loginIdQuery' ).modal( 'show' );
        openLoginIdFindForm( this );
    }
    loginIdFindFormGridClickOK ( selectedRows ) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.completedBy != selectedRows[0].loginId ) {
            this.valChanged();
        }
        this.domain.currentRecord.completedBy = selectedRows[0].loginId;
    }

    openStandardTextFind () {
        angular.element( '#standardTextQuery' ).modal( 'show' );
        let busUnit;
        if ( this.domain.isNewRecord ) {
            busUnit = this.userData.businessUnit;
        } else {
            busUnit = this.domain.currentRecord.businessUnit;
        }
        let copyToAttachmentDTO = {
            "moduleType":    this.faiScopeAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.faiScopeAttachSettings.businessUnit,
            "attachmentGrp": this.faiScopeAttachSettings.attachmentGrp
        };
        openStandardTextFindForm( this, busUnit, "appliesToIpFaiScope", copyToAttachmentDTO );
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.faiScope ) {
            this.domain.currentRecord.faiScope = this.domain.currentRecord.faiScope + "\n" + memo;
        } else {
            this.domain.currentRecord.faiScope = memo;
        }
        if (attachmentGrpUpdated) {
            this.faiScopeAttachSettings.attachmentGrp = attachmentGrp;
            this.saveFaiScopeAttachments(attachmentGrp);
        }
        this.valChanged();
    }

    openZoomMemo ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    reviewClicked() {
        if (this.domain.currentRecord.reviewDate || this.domain.currentRecord.reviewedBy) {
            this.isReviewed = true;
            this.warningMessage = this.vari[0].FAI_REVIEW_QUESTION;
            angular.element( '#reviewWarningMessYesNo' ).modal( 'hide' );
        } else {
            this.isReviewed = false;
            this.warningMessage = this.vari[0].FAI_REVIEW_QUESTION;
            angular.element( '#reviewWarningMessYesNo' ).modal( 'hide' );
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.valChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.userViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentRecord.faiScope',
            "readOnly": 'vm.userViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default RiFaiInspectController;