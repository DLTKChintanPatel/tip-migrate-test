// LINT_TAG 6A4ADCCF1C160F9368B4635EADA29CEA951899A25505E88CB10493E7D61634AF
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeDetailsController extends OperationCodeController {
    constructor ( operationCodeDetailsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'operationCodeDetails', dataService, operationcodedomain, operationCodeDetailsService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.operationCodeDetailsService = operationCodeDetailsService;
        this.domain = operationcodedomain;
        this.operationCodeAuditTrailListGridContainer = this.enums.OPERATION_CODE_AUDIT_TRAIL_CONTAINER;
        this.operationCodeAuditTrailListGenericName = this.enums.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME;
        this.operationCodeAuditTrailListGridData = [];
        this.routeCodeTemplateListGridContainer = this.enums.ROUTE_CODE_TEMPLATE_CONTAINER;
        this.routeCodeTemplateListGenericName = this.enums.ROUTE_CODE_TEMPLATE_GENERIC_NAME;
        this.routeCodeTemplateListGridData = [];
        this.openWorkOrderListGridContainer = this.enums.OPEN_WORK_ORDER_CONTAINER;
        this.openWorkOrderListGenericName = this.enums.OPEN_WORK_ORDER_GENERIC_NAME;
        this.openWorkOrderListGridData = [];
        this.routeCodeTemplateListGridCanEdit = true;
        this.openWorkOrderListGridCanEdit = true;
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.createNewDisable = false;
        // this.openWorkOrderListGridConfig ={}
        // this.routeCodeTemplateListGridConfig ={}

        this.qyeryButton = false;
        let self1 = this;

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self1.initializeVariables();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self1.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self1.cancelChanges();
        } );
        $scope.$on( 'CREATE_OPERATION_CODE', function ( event, arg ) {
            self1.createNewOperationCode();
        } );
        $scope.$on( 'DELETE_OPERATION_CODE', function ( event, arg ) {
            self1.deleteOperationCode();
        } );
        this.initializeVariables();
    }

    initializeVariables () {
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable = false;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.warningMessage = "";
        this.operationMethodList = {
            "":  this.vari[0].BLANK,
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION,
            "N": this.vari[0].NORMAL_MANUFACTURING,
        };
        this.reqSfeWitnessList = [ 'N', 'M', 'P' ];
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDate( this.operationRecord.dateModified ) : null;
        this.originalOperationRecord = angular.copy( this.operationRecord );
        this.screenIsViewOnly = false;
        if ( this.operationRecord.rstatus == "I" || this.operationRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "V" || !this.userData.menuAccessMap.SFEfrmGOperation828.accessType ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            if ( !this.userData.menuAccessMap.SFEfrmGOperation828 ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go( 'error', { "data": this.warningMessage } );
            } else if ( this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "V" ) {
                this.domain.createNewDisable = true;
            }
        }
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true
        };

        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.initializeDmTemplate();
    }

    createNewOperationCode () {
        this.originalOperationRecord = this.domain.currentSelectedOperationRecord;
        this.domain.currentSelectedOperationRecord = {};
        this.operationRecord = {};
        this.operationRecord.GOperationPk = 0;
        this.operationRecord.operationCode = "";
        this.operationRecord.operationDesc = "";
        this.operationRecord.passFail = "F";
        this.operationRecord.warnOfOpenNc = "F";
        this.operationRecord.allowProWOpennc = "F";
        this.operationRecord.allowModsByUsr = "T";
        this.operationRecord.operationOffset = null;
        this.operationRecord.operationOrder = null;
        this.operationRecord.rstatus = "A";
        this.operationRecord.defectPopupSn = 0;
        this.operationRecord.appliesToIp = "F";
        this.operationRecord.appliesToRouting = "F";
        this.operationRecord.appliesToNc = "F";
        this.operationRecord.appliesToSpc = "F";
        this.operationRecord.businessUnit = this.userData.businessUnit;
        this.operationRecord.useAsDevhistRec = "F";
        this.operationRecord.preventIfPriorIncomplete = "F";
        this.operationRecord.whoModified = this.userData.loginId;
        this.operationRecord.dateModified = null;
        this.operationRecord.snPopupType = "No Pop up";
        this.operationRecord.attachmentGrpTemplate = 0;
        this.operationRecord.routeCode = null;
        this.operationRecord.reqToolUsage = "F";
        this.operationRecord.minToolsRequired = 0;
        this.operationRecord.limitConfigAccess = "F";
        this.operationRecord.hostMrpType = null;
        this.operationRecord.hostOrganization = null;
        this.operationRecord.hostLastImportDate = null;
        this.operationRecord.launchExternalType = "N";
        this.operationRecord.opControlFromHost = "F";
        this.operationRecord.opControlInspection = "F";
        this.operationRecord.opControlManufacturing = "F";
        this.operationRecord.opControlOsp = "F";
        this.operationRecord.revision = 0;
        this.operationRecord.customPopupRevision = null;
        this.operationRecord.reworkStep = "F";
        this.operationRecord.isAttachmentGrpTemplateRevised = "F";
        this.operationRecord.useForFaiProcessing = "T";
        this.operationRecord.reqSfeWitness = "N";

        this.dateModified = "";

        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = false;
        this.isDataModified = false;
        this.warningMessage = "";
        this.operationMethodList = {
            "":  this.vari[0].BLANK,
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION,
            "N": this.vari[0].NORMAL_MANUFACTURING,
        };
        this.screenIsViewOnly = false;
        this.initializeDmTemplate();
    }

    openAuditTrailModal () {
        angular.element( "#operationCodeAuditTrailWarningModal" ).modal( "show" );
        let params = {
            "businessUnit":  this.operationRecord.businessUnit,
            "operationCode": this.operationRecord.operationCode
        };
        this.operationCodeDetailsService.getOperationCodeAuditTrail( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else {
                this.operationCodeAuditTrailListGridConfig = this.listAuditTrailGetGridConfig( this );
                if ( data.gOperationHistList ) {
                    this.operationCodeAuditTrailListGridData = data.gOperationHistList;
                } else {
                    this.operationCodeAuditTrailListGridData = [];
                }
            }
        } );
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeDetailsService.getAuditTrailListGridColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = initGridStateStoring( self, self.operationCodeAuditTrailListGridContainer, self.operationCodeAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.operationCodeAuditTrailListGridContainer, self.operationCodeAuditTrailListGenericName, self.operationCodeAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    initializeDmTemplate(){
        this.dmTemplateAttachmentSettings.businessUnit = this.operationRecord.businessUnit
        this.dmTemplateAttachmentSettings.attachmentGrp = this.operationRecord.attachmentGrpTemplate
        this.dmTemplateAttachmentSettings.isViewOnly = this.screenIsViewOnly;
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp){
        this.operationRecord.attachmentGrpTemplate = attachmentGrp;
        this.operationRecord.isAttachmentGrpTemplateRevised = "T";
        this.dataModified();
    }

    dataModified () {
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
    }

    operationMethodChanged () {
        if ( this.operationRecord.launchExternalType != 'N' ) {
            this.operationRecord.reqSfeWitness == 'N';
        }
    }

    cancelChanges () {
        this.operationRecord = this.originalOperationRecord;
        this.domain.currentSelectedOperationRecord = this.operationRecord;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.domain.deleteDisable = false;
        this.domain.createNewDisable = false;
        this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDate( this.operationRecord.dateModified ) : null;
        if ( angular.equals( this.operationRecord, {} ) ) {
            this.screenIsViewOnly = true;
        }
        this.initializeDmTemplate();
    }

    saveData () {
        if ( this.operationRecord && this.operationRecord.operationCode ) {
            if ( ( this.operationRecord.launchExternalType == "I" || this.operationRecord.launchExternalType == "S" ) && this.operationRecord.opControlInspection != "T" ) {
                this.warningMessage = this.vari[0].OPERATION_CODE_OPERATION_CONTROL_NOT_SET_TO_INSPECTION_MUST_HAVE_AN_OPERATION_METHOD;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else {
                if ( this.isDataModified ) {
                    this.operationRecord.reqSfeWitness = this.operationRecord.reqSfeWitness ? this.operationRecord.reqSfeWitness : "N";
                    this.operationRecord.operationCode = this.operationRecord.operationCode.toUpperCase();
                    let params = {
                        "isOperationCodeDetailUpdated":   true,
                        "isOpCodeToSkillLevelRelUpdated": false,
                        "isOpCodeToDefectCodeRelUpdated": false,
                        "operationRecord":                this.operationRecord,
                        "opeartionCodeToSkillLevelList":  [],
                        "operationCodeToDefectCodeList":  []
                    };
                    this.operationCodeDetailsService.saveOrUpdateOperationCodeData( params ).then( data =>{
                        if ( data.message == "DUPLICATE_OPERATION_CODE" ) {
                            this.warningMessage = this.vari[0][data.message];
                            angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
                        } else if ( data.message == "NO_DATA_CHANGES" ) {
                            this.isDataModified = false;
                        } else if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
                        } else {
                            this.operationRecord = data.operationRecord;
                            this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDate( this.operationRecord.dateModified ) : null;
                            this.updateOperationCodeGridData();
                            this.domain.currentSelectedOperationRecord = this.operationRecord;
                            this.originalOperationRecord = angular.copy( this.operationRecord );
                            this.isDataModified = false;
                            this.domain.saveDataDisable = true;
                            this.domain.deleteDisable = false;
                            this.domain.createNewDisable = false;
                            this.routeCodeOrOpenWOUpdated = false;
                            this.getRouteCodeRemplateAndOpenWOWaitingOperationRouting();
                        }
                    } );
                }
            }
        } else {
            if ( !this.operationRecord || !this.operationRecord.operationCode ) {
                this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            }
        }
    }

    deleteOperationCode () {
        this.operationRecord.rstatus = "I";
        let params = {
            "isOperationCodeDetailUpdated":   true,
            "isOpCodeToSkillLevelRelUpdated": false,
            "isOpCodeToDefectCodeRelUpdated": false,
            "operationRecord":                this.operationRecord,
            "opeartionCodeToSkillLevelList":  [],
            "operationCodeToDefectCodeList":  []
        };
        this.operationCodeDetailsService.saveOrUpdateOperationCodeData( params ).then( data =>{
            if ( data.message == "DUPLICATE_OPERATION_CODE" ) {
                this.warningMessage = this.vari[0][data.message];
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else {
                if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
                    let rowIndex = this.domain.operationCodeGridData.indexOf( this.domain.currentSelectedOperationRecord );
                    if ( rowIndex > -1 ) {
                        this.domain.operationCodeGridData.splice( rowIndex, 1 );
                    }
                }
                if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
                    let rowIndex = this.domain.currentOperationCodeGridResults.indexOf( this.domain.currentSelectedOperationRecord );
                    if ( rowIndex > -1 ) {
                        this.domain.currentOperationCodeGridResults.splice( rowIndex, 1 );
                    }
                }
                this.domain.currentSelectedOperationRecord = {};
                this.$state.go( "app.operationcode.operationcodelist" );
            }
        } );
    }

    updateOperationCodeGridData () {
        if ( this.operationRecord.revision > 1 ) {
            if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
                let rowIndex = this.domain.operationCodeGridData.indexOf( this.domain.currentSelectedOperationRecord );
                if ( rowIndex > -1 ) {
                    this.domain.operationCodeGridData[rowIndex] = this.operationRecord;
                }
            }
            if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
                let rowIndex = this.domain.currentOperationCodeGridResults.indexOf( this.domain.currentSelectedOperationRecord );
                if ( rowIndex > -1 ) {
                    this.domain.currentOperationCodeGridResults[rowIndex] = this.operationRecord;
                }
            }
        } else if ( this.operationRecord.revision == 1 ) {
            this.domain.operationCodeGridData.push( this.operationRecord );
        }
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting () {
        let params = {
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit
        };
        this.operationCodeDetailsService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
            } else {
                if ( data.openWOWaitingOperationRoutingList ) {
                    this.openWorkOrderListGridData = data.openWOWaitingOperationRoutingList;
                } else {
                    this.openWorkOrderListGridData = [];
                }
                if ( data.routeCodeTemplateList ) {
                    this.routeCodeTemplateListGridData = data.routeCodeTemplateList;
                } else {
                    this.routeCodeTemplateListGridData = [];
                }

                if ( this.openWorkOrderListGridData.length > 0 || this.routeCodeTemplateListGridData.length > 0 ) {
                    angular.element( "#updateOperationCodeModal" ).modal( "show" );
                    this.routeCodeUpdateDisable = false
                    this.woUpdateDisable = false
                    this.enableDisableBasedOnUpdate("routeCodeUpdateDisable",this.routeCodeTemplateListGridData)
                    // this.enableDisableBasedOnUpdate("woUpdateDisable",this.openWorkOrderListGridData)
                    // let self = this
                    // setTimeout(function(){
                    this.openWorkOrderListGridConfig = this.getOpenWorkOrderGridConfig( this );
                    this.routeCodeTemplateListGridConfig = this.getRouteCodeGridConfig( this );
                    // }, 1000);
                }
            }
        } );
    }

    getOpenWorkOrderGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeDetailsService.getOpenWoListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            // 'editing.allowUpdating': 'vm.gridcanedit',
            // 'editing.allowAdding': false,
        };
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.openWorkOrderListGridCanEdit
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            e.cancel = true;
            if ( e.data.updated == "F" || e.data.updated == false ) {
                e.cancel = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.openWorkOrderListGridContainer, self.openWorkOrderListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.openWorkOrderListGridContainer, self.openWorkOrderListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getRouteCodeGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeDetailsService.getRouteCodeListGridColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            // 'editing.allowUpdating': 'vm.gridcanedit',
            // 'editing.allowAdding': false,
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.routeCodeTemplateListGridCanEdit
        };
        gridConfig.height = 300;
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            e.cancel = true;
            if ( e.data.updated == "F" || e.data.updated == false ) {
                e.cancel = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.routeCodeTemplateListGridContainer, self.routeCodeTemplateListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.routeCodeTemplateListGridContainer, self.routeCodeTemplateListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    //Route Code Template updating

    routeCodeTemplateSelectAll () {
        this.routeCodeTemplateListGridData.forEach( function ( obj ) {
            obj.selected = "T";
        } );
    }

    routeCodeTemplateUnselectAll () {
        this.routeCodeTemplateListGridData.forEach( function ( obj ) {
            if ( obj.updated == "F" || obj.updated == false ) {
                obj.selected = "F";
            }
        } );
    }

    updateRouteCodeTemplateList () {
        let params = {
            "routeCodeTemplateList": [],
            "operationRecord":       this.operationRecord
        };
        let arrayOfSelectedRowIndexes = [];
        for ( let i = 0; i < this.routeCodeTemplateListGridData.length;i++ ) {
            if ( this.routeCodeTemplateListGridData[i].selected == "T" || this.routeCodeTemplateListGridData[i].selected == true ) {
                params.routeCodeTemplateList.push( this.routeCodeTemplateListGridData[i] );
                arrayOfSelectedRowIndexes.push( i );
            }
        }
        let numberOfSelectedRecords = params.routeCodeTemplateList.length;
        if ( numberOfSelectedRecords > 0 ) {
            this.operationCodeDetailsService.updateRouteCodeTemplateList( params ).then( data =>{
                if ( data.message ) {
                    angular.element( "#updateOperationCodeModal" ).modal( "hide" );
                    this.warningMessage = data.message;
                    angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
                } else {
                    if ( data.routeCodeTemplateList ) {
                        this.routeCodeTemplateListGridData = data.routeCodeTemplateList;
                        this.routeCodeOrOpenWOUpdated = true;
                        for ( let i = 0 ;i < arrayOfSelectedRowIndexes.length;i++ ) {
                            this.routeCodeTemplateListGridData[arrayOfSelectedRowIndexes[i]].selected = "T";
                            this.routeCodeTemplateListGridData[arrayOfSelectedRowIndexes[i]].updated = "T";
                        }
                        this.enableDisableBasedOnUpdate("routeCodeUpdateDisable",this.routeCodeTemplateListGridData)
                    }
                }
            } );
        } else {
            // angular.element( "#updateOperationCodeModal" ).modal( "hide" );
            this.warningMessage = this.vari[0].NO_DATA_SELECTED_TO_UPDATE;
            angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
        }
    }

    enableDisableBasedOnUpdate(propertyTobeUpdated, gridData){
        if(!gridData || gridData.length == 0){
            this[propertyTobeUpdated] = true
        }
        else{
            let updatedRecordsList = gridData.filter(function(record){
                return record.updated == "T"
            })
            if(updatedRecordsList.length == gridData.length){
                this[propertyTobeUpdated] = true
            }
        }
    }

    //Open WO updating

    openWOSelectAll () {
        this.openWorkOrderListGridData.forEach( function ( obj ) {
            obj.selected = "T";
        } );
    }

    openWOUnselectAll () {
        this.openWorkOrderListGridData.forEach( function ( obj ) {
            if ( obj.updated == "F" || obj.updated == false ) {
                obj.selected = "F";
            }
        } );
    }

    updateOpenWOWithOperationRoutingRecords () {
        let params = {
            "openWOWaitingOperationRoutingList": [],
            "operationRecord":                   this.operationRecord
        };
        let arrayOfSelectedRowIndexes = [];
        for ( let i = 0; i < this.openWorkOrderListGridData.length;i++ ) {
            if ( ( this.openWorkOrderListGridData[i].selected == "T" || this.openWorkOrderListGridData[i].selected == true ) && ( this.openWorkOrderListGridData[i].updated == "F" || this.openWorkOrderListGridData[i].selected == false ) ) {
                params.openWOWaitingOperationRoutingList.push( this.openWorkOrderListGridData[i] );
                arrayOfSelectedRowIndexes.push( i );
            }
        }
        let numberOfSelectedRecords = params.openWOWaitingOperationRoutingList.length;
        if ( numberOfSelectedRecords > 0 ) {
            this.operationCodeDetailsService.updateOpenWOWithOperationRoutingRecords( params ).then( data =>{
                if ( data.message ) {
                    angular.element( "#updateOperationCodeModal" ).modal( "hide" );
                    this.warningMessage = data.message;
                    angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
                } else {
                    if ( data.openWOWaitingOperationRoutingList ) {
                        this.openWorkOrderListGridData = data.openWOWaitingOperationRoutingList;
                        this.routeCodeOrOpenWOUpdated = true;
                        for ( let i = 0 ;i < arrayOfSelectedRowIndexes.length;i++ ) {
                            this.openWorkOrderListGridData[arrayOfSelectedRowIndexes[i]].selected = "T";
                            this.openWorkOrderListGridData[arrayOfSelectedRowIndexes[i]].updated = "T";
                        }
                        this.enableDisableBasedOnUpdate("woUpdateDisable",this.openWorkOrderListGridData)
                    }
                }
            } );
        } else {
            // angular.element( "#updateOperationCodeModal" ).modal( "hide" );
            this.warningMessage = this.vari[0].NO_DATA_SELECTED_TO_UPDATE;
            angular.element( "#operationCodeDetailsWarningModal" ).modal( "show" );
        }
    }

    clickOkUpdateOperationCodeModal () {
        if ( !this.routeCodeOrOpenWOUpdated ) {
            this.warningMessage = this.vari[0].NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_LEAVE;
            angular.element( "#updateOperationCodeModal" ).modal( "hide" );
            angular.element( "#operationCodeNoChangesWarningModal" ).modal( "show" );
        }
        else{
            angular.element("#updateOperationCodeModal").modal("hide")
        }
    }

    noChangesWarningModalClickNo () {
        angular.element( "#operationCodeNoChangesWarningModal" ).modal( "hide" );
        angular.element( "#updateOperationCodeModal" ).modal( "show" );
    }

    warningModalClickOk () {
        if ( this.warningMessage == this.vari[0].NO_DATA_SELECTED_TO_UPDATE ) {
            angular.element( "#operationCodeNoChangesWarningModal" ).modal( "hide" );
            angular.element( "#updateOperationCodeModal" ).modal( "show" );
        } else if ( this.warningMessage == this.vari[0].DUPLICATE_OPERATION_CODE ) {
            setTimeout( function () {
                $( "#operationCodeField" ).focus();
            }, 250 );
        }
    }

    openRouteCode () {
        angular.element( "#routeCodeQuery" ).modal( "show" );
        openRouteCodeFindForm( this );
    }

    routeCodeFindFormGridClickOK ( routeCodeSelectedRow ) {
        this.operationRecord.routeCode = routeCodeSelectedRow.routeCode;
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isDataModified ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#operationCodeDetailsWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.saveData();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default OperationCodeDetailsController;
