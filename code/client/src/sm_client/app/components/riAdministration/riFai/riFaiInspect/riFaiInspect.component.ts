// LINT_TAG 25A98D123B3502475D5BAEBD5137E7EEEDC32E598CD448F329E239D023177C96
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
import { RiFaiCommonController } from '../riFaiCommon.controller';
import { AfterViewInit, OnDestroy, OnInit } from '@angular/core';
import { RiFaiInspectService } from './riFaiInspect.service';
import { $q } from '@uirouter/core';
import angular from 'angular';
import DevExpress from 'devextreme';
import dataService from 'src/sm_client/app/common/dataservice/dataService';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import messageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiFaiDomain } from '../riFai.domain';
import { RiFaiService } from '../riFai.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

export class RiFaiInspect extends RiFaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riFaiTraceListGridName: GRID_CONTAINERS_GENERIC_NAMES;
    userCanEdit: boolean;
    userViewOnly: boolean;
    turnOffPartRev: boolean;
    turnOffComplete: boolean;
    opCodeRequired: boolean;
    faiScopeAttachSettings: any;
    noReview: boolean;

    constructor (private riFaiInspectService: RiFaiInspectService, domain: RiFaiDomain, tipSharedService: TipSharedService, riFaiService: RiFaiService ) {
        super( 'riFaiInspect', domain, tipSharedService, riFaiService);

    }

    ngOnInit(): void {
        super.onInit();
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_LIST_GRID_CONTAINER;
        this.riFaiTraceListGridName = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_LIST_GRID_GENERIC_NAME;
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

        this.setSelections();

        
        this.subscribeToEventQueueService(this.domain, 'FAI_RECORD_CHANGED',  () => {
            this.changeSelectedRow();
        } );
        
        this.subscribeToEventQueueService(this.domain, 'FAI_NEW_RECORD', () => {
            this.newRecord( self );
        } );
        
        this.subscribeToEventQueueService(this.domain, 'FAI_SAVE_RECORD', () => {
            this.saveRecord( self );
        } );
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    activate(): void {
        this.riFaiTraceListGridConfig = this.getListGridConfig();
        if ( this.domain.isNewRecord ) {
            this.newRecord( this );
        } else {
            this.initAttachmentBars();
            this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
            this.getFaiScope();
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riFaiInspectService.getFaiTraceListColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.paging = {
            "enabled":  false,
        };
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

    getFaiScope(): void {
        if ( this.domain.currentRecord.faiScopeMtsn && this.domain.currentRecord.faiScopeMtsn > 0 && !this.domain.currentRecord.faiScope ) {
            let params: MemoRequestDTO = {};
            params.moduleType = "RI";
            params.rStatus = "A";
            params.mtsn = this.domain.currentRecord.faiScopeMtsn;
            params.businessUnit = this.domain.currentRecord.businessUnit;

            this.riFaiInspectService.getMemoText( params ).subscribe( data => {
                $log.info( "getMemoText: ", data );
                if ( data.message ) {
                    this.showOkWarningMessage(data.message);
                } else {
                    this.domain.currentRecord.faiScope = data.text;
                    this.domain.selectedRow.faiScope = data.text;
                }
            } );
        }
    }

    newRecord(): void {
        this.domain.setCurrentRecordToNew();
        this.setSelections();
        if (this.domain.riSetup) {
            this.domain.currentRecord.partRevision = this.domain.riSetup.substPartRev;
        }
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.initAttachmentBars();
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
            this.domain.currentModified = false;
            this.domain.isNewRecord = false;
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
        if ( this.validateRecord( self ) ) {
            $log.info( "saveRecord" );

            if (this.domain.isNewRecord && this.domain.currentRecord.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.currentRecord.partNumber);
            }
            if (this.domain.isNewRecord && this.domain.currentRecord.vnumber) {
                this.dataService.addMRUEntry('supplierMRU', this.domain.currentRecord.vnumber);
            }

            let param = angular.copy(this.domain.currentRecord);
            //Convert date object into mm/dd/yyyy format
            param.dateCompleted = this.dateToFrmtDate( this.domain.currentRecord.dateCompleted );
            param.dateModified = this.dateToFrmtDate( this.domain.currentRecord.dateModified );
            param.firstDate = this.dateToFrmtDate( this.domain.currentRecord.firstDate );
            param.reviewDate = this.dateToFrmtDate( this.domain.currentRecord.reviewDate );
            if (this.domain.currentRecord.faiComplete == "true" || this.domain.currentRecord.faiComplete == 'T') {
                param.faiComplete = 'T';
            } else {
                param.faiComplete = 'F';
            }

            // save
            if ( this.domain.isNewRecord ) {
                // new record
                this.service.riFaiSaveUpdate( param ).then( data => {
                    $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        this.domain.riFaiListData.push( data );
                        this.domain.riFaiListIdx = -1;
                        this.domain.isNewRecord = false;
                        this.domain.currentModified = false;
                        this.domain.selectedRow = data;
                        this.setCurrentRecordFromSelected();
                        // this.domain.currentRecord = {};
                        // this.$state.go( 'app.rifai.rifailist' );
                    }
                } );
            } else {
                // existing record
                if ( this.domain.currentRecord.faiScope != this.domain.selectedRow.faiScope ) {
                    this.domain.currentRecord.isFaiScopeTextRevised = 'T';
                    param.isFaiScopeTextRevised = 'T';
                }
                this.service.riFaiSaveUpdate( param ).then( data => {
                    $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        // copy to selectedRow
                        angular.copy( data, this.domain.selectedRow );
                        this.domain.currentRecord = data;
                        this.changeSelectedRow();
                    }
                } );
            }
            this.domain.currentRecord.dateCompleted = this.frmtDateToDate( this.domain.currentRecord.dateCompleted );
            this.domain.currentRecord.dateModified = this.frmtDateToDate( this.domain.currentRecord.dateModified );
            this.domain.currentRecord.firstDate = this.frmtDateToDate( this.domain.currentRecord.firstDate );
            this.domain.currentRecord.reviewDate = this.frmtDateToDate( this.domain.currentRecord.reviewDate );
        }
    }

    validateRecord ( self ) {
        $log.info( "validateRecord" );
        let res = true;

        if ( !this.domain.currentRecord.partNumber ) {
            this.warningMessage = this.vari[0].PARTNUM_REQUIRED;
            this.focusId = "partNumber";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.riSetup.ignorePartRev != 'T' && !this.domain.currentRecord.partRevision ) {
            this.warningMessage = this.vari[0].PARTREV_REQUIRED;
            this.focusId = "partRevision";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( !this.domain.currentRecord.faiType ) {
            this.warningMessage = this.vari[0].FAITYPE_REQUIRED;
            this.focusId = "faiType";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( !this.domain.currentRecord.partType ) {
            this.warningMessage = this.vari[0].PARTTYPE_REQUIRED;
            this.focusId = "partType";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.opCodeRequired && !this.domain.currentRecord.operationCode ) {
            this.warningMessage = this.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
            this.focusId = "operationCode";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.currentRecord.faiType == 'P' && !this.domain.currentRecord.reason ) {
            this.warningMessage = this.vari[0].PARTIALREASON_REQUIRED;
            this.focusId = "reason";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.currentRecord.forceFiOnNextR == 'T' && !this.domain.currentRecord.reasonForReactivation ) {
            this.warningMessage = this.vari[0].ENTER_REASON_FOR_REACTIVATION;
            this.focusId = "reasonForReactivation";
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

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    this.validData = false;
                    //
                    ekey = errors[key][1];
                    str = this.vari[0][ekey];
                    errorMsg += ( str.replace( "%1%", this.vari[0][key] ) + '\n' );
                    if ( this.focusId == "" ) {
                        this.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.savedDataWarningMsgs.push( pair );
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

            this.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningMessage = createWarningMessage.replace( "%1%", this.vari[0][key] );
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
        var self = this;
        let index = this.savedDataWarningMsgs.findIndex( function ( element ) {
            return element[0] == this.focusId;
        } );

        if ( index > -1 ) {
            this.savedDataWarningMsgs.splice( index, 1 );
            this.domain.currentRecord.userAcceptedWarnings.push( this.domain.focusId );
        }
        this.showNextWarningMessage();
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        this.doFocus();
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
        let warningMessage;
        if ( this.domain.currentRecord.reviewedBy ) {
            warningMessage = this.vari[0].FAI_UNREVIEW_QUESTION;
        } else {
            warningMessage = this.vari[0].FAI_REVIEW_QUESTION;
        }
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    warningMessage === this.vari[0].FAI_UNREVIEW_QUESTION ? this.clearReview() : this.setReview();
                }
            });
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
                    this.valChanged();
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