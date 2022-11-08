// LINT_TAG 8CD0D691F13537CF248BD5E80EE449C49AF2396D4279BE147F9539CEABB7DED
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsDataAll, gridDoubleClick } from '../grid/grid.controller';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../common/workOrderFindForm/workOrderFindForm.controller';
import { openCustomerFindForm } from '../common/customerFindForm/customerFindForm.controller';
import { openOperationFindForm } from '../common/operationFindForm/operationFindForm.controller';
import { checkItemMasterControl } from '../common/itemMasterControlForm/itemMasterControlForm.controller';
import { openZoomMemoForm } from '../common/zoomMemoForm/zoomMemoForm.controller';

class SerialAssignController extends ComponentController {
    constructor ( serialAssignService, dataService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'serialAssign', dataService, $state, $q, $scope );

        this.location = $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.serialAssignService = serialAssignService;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.seeAutoCustAssign = false;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        let sfeMenuAccess = this.userData && this.userData.menuAccessMap.SFEfrmGSerialAssignments822 ?
            this.userData.menuAccessMap.SFEfrmGSerialAssignments822.accessType : "N";
        let tipQaMenuAccess = this.userData && this.userData.menuAccessMap.SNfrmGSerialAssignments5 ?
            this.userData && this.userData.menuAccessMap.SNfrmGSerialAssignments5.accessType : "N";
        this.accessType = this.userData.moduleId === 'SFE' ? sfeMenuAccess : tipQaMenuAccess;

        this.customerData = {};
        this.getSnSetup().then(() => {
            this.getPwadmin().then(() => {
                this.choice = "B";
                this.reassignCount = 0;
                if (this.accessType == "N") {
                    this.warningMessage = "You are not authorized to access serial assignment";
                    this.$state.go('error', { "data": this.warningMessage });
                } else if (this.accessType == "E") {
                    this.viewOnly = false;
                } else if (this.accessType == "V") {
                    this.viewOnly = true;
                }
                this.userCanEdit = !this.viewOnly;

                //this.snGtrThanWoQty = this.snSetup.snGtrThanWoQty;
                this.canEditThisPage = !this.viewOnly;
                this.canCreateConfig = false;
                this.canAutoAssign = false;
                this.canUnAssign = false;
                this.canManualAssign = false;
                this.canAutoCustAssign = false;
                this.reassignModified = false;
                this.buildUid = false;
                this.serialQtyExceeded = false;
                this.custSerialAssignFailed = false;
                this.userAcceptedWarningMsgs = false;
                this.partHoldChecks = [ this.enums.ITEM_MASTER_HOLD.ASSIGNSERIALS ];
                this.partIsOnHold = false;
                this.proceedNoUid = false;
                this.proceedRevDiff = false;
                this.customerData = {};
                this.autoAssignmentInProgress = false;
                this.softValidateReassignRow = false;
                this.softValidateReassignRowConfirm = false;
                this.softValidateReassignRowFunc = null;
                this.attemptedToAssign = false;
                this.rejectedItemMasterControl = false;

                this.headerData = {};
                this.headerData.operator = this.userData.loginId;
                this.headerData.phantomQty = 1;
                this.headerData.totAssign = 0;
                this.headerData.totPhantomAssign = 0;

                this.tccData = {};

                this.initGrids();

                this.workOrderData = {};
                //this.workOrderData.workOrder = this.domain.selectedWorkOrderData.workOrder;
                //this.woChanged();

                this.activate();
            });
        });

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "caList tip:logout" );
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

        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    }

    initGrids () {
        this.sfeSnAssignGridContainer = this.enums.SNASSIGN_GRID_CONTAINER;
        this.sfeSnAssignGenericName = this.enums.SNASSIGN_GENERIC_NAME;
        this.assignGridConfig = this.getAssignGrid( this );
        this.assignGridData = [];
        this.assignGridCanEdit = false;

        this.sfeSnRangeGridContainer = this.enums.SFE_SNRANGE_GRID_CONTAINER;
        this.sfeSnRangeGenericName = this.enums.SFE_SNRANGE_GENERIC_NAME;
        this.snRangeGridConfig = this.getRangeGrid( this.vari[0] );
        this.snRangeGridData = [];
        this.snRangeGridCanEdit = false;

        this.sfeSnReassignGridContainer = this.enums.SFE_SNREASSIGN_GRID_CONTAINER;
        this.sfeSnReassignGenericName = this.enums.SFE_SNREASSIGN_GENERIC_NAME;
        this.reassignGridConfig = this.getReassignGrid( this.vari[0] );
        this.reassignGridData = [];
        this.reassignGridCanEdit = true;

        this.sfeSnIntCustGridContainer = this.enums.SFE_INTCUSTDATA_GRID_CONTAINER;
        this.sfeSnIntCustGenericName = this.enums.SFE_INTCUSTDATA_GENERIC_NAME;
        this.snIntCustGridConfig = this.getIntCustGrid( this.vari[0] );
        this.snIntCustGridData = [];

        this.selectBOMPartRevContainer = this.enums.SELECT_BOM_PART_REVISION_CONTAINER;
        this.selectBOMPartRev = this.enums.SELECT_BOM_PART_REVISION;
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid( this.vari[0] );
    }

    activate () {
        super.activate();
        this.getTccTop();
        this.getTccMiddle();
        this.getTccBottom();
        this.getCriticalView();
        this.uidChange();
        if ( this.viewOnly ) {
            this.setScreenViewOnly ();
        }

        setTimeout( "angular.element( '#snAssign' ).trigger( 'click' )", 10 );
    }

    getBuildUid () {
        this.buildUid = true;
        if ( this.userData.businessUnitObj.generateUidSnAssign != "T" ) {
            this.buildUid = false;
        } else
        if ( this.userData.businessUnitObj.genUidOnlyUidTraceParts == "T" &&
                ( !this.itemMaster || this.itemMaster.traceByUid != "T" ) ) {
            this.buildUid = false;
        }
    }

    getSnSetup () {
        return this.dataService.getSnSetup()
            .then( data => {
                $log.info( 'get snSetup: ', data.data );
                if ( data.data.message ) {
                    this.warningMessage = this.getVariMessage( data.data.message );
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    this.snSetup = data.data.snSetup;
                    this.snGtrThanWoQty = this.snSetup.snGtrThanWoQty;
                }
            } );
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let self = this;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSnPwAdmin( params )
            .then( data => {
                $log.info( 'getSnPwAdmin: ', data.data );
                if ( data.data.message ) {
                    self.warningMessage = data.data.message;
                    angular.element( "#snAssignWarnModel" ).modal( "show" );
                } else {
                    self.snPwadmin = data.data.snPwadmin;
                    if (self.snPwadmin.allowAutoCustSnAssign == 'T') {
                        this.seeAutoCustAssign = true;
                    } else {
                        this.seeAutoCustAssign = false;
                    }
                }
            } );
    }

    uidChange () {
        if ( this.choice === 'B' ) {
            this.getStandardBU();
        } else {
            this.getStandardCU();
        }
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.assignViewDataSources( this.criticalView, this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView );
    }

    autoCustGen() {
        let self = this;
        let ginst = getGridInstance(this.sfeSnAssignGridContainer);
        let rows = ginst.getSelectedRowsData();
        // validate
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].custSerialNumber) {
                let message = "CUSTOMER_SERIAL_NUMBER_ALREADY_ASSIGNED";
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        // run
        let params = {
            "workOrder":         this.workOrderData.workOrder,
            "customerNumber":    this.workOrderData.customerId,
            "partNumber":        this.workOrderData.partNumber,
            "businessUnit":      this.userData.businessUnit,
            "serialAssignments": rows
        };
        this.serialAssignService.autoAssignCustSerialNumbers(params).then(data => {
            $log.info("autoAssignCustSerialNumbers result: ", data);
            if (data.message) {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
            }
        });
    }

    setScreenViewOnly () {
        this.canEditThisPage = false;
        this.userCanEdit = false;
        let combinedArrayOfAllSection = [ this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    assignViewDataSources ( criticalView, standardView, tccTopView, tccMiddleView, tccBottomView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( tccTopView );
        this.assignUILayoutDataSources( tccMiddleView );
        this.assignUILayoutDataSources( tccBottomView );
    }

    getAssignGrid ( self ) {
        let lang = self.vari[0];
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.serialAssignService.getAssignListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": false,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.onSelectionChanged = ( selectedRows ) => {
            self.canCreateConfig = self.canCreateConfiguration( selectedRows.selectedRowsData );
            self.canUnAssign = ( self.canEditThisPage && !self.rejectedItemMasterControl && self.snPwadmin.allowSnUnassign == "T" && selectedRows.selectedRowsData.length > 0 );
            self.canAutoCustAssign = ( self.canEditThisPage && !self.rejectedItemMasterControl && self.snPwadmin.allowAutoCustSnAssign == "T" && self.customerPart && self.customerPart.autoGenSerialNumber == 'S' && self.customerPart.autoAssignSerial != 'T' && selectedRows.selectedRowsData.length > 0 );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.openTcTraceability(e.data);
            }
        };
        return gridConfig;
    }

    openTcTraceability(selectedRow) {
        if (selectedRow.configCreated == 'T' && this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.SNfrmSnConfiguration5 && this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType != 'N') {
            let params = {
                "serialNum":  selectedRow.serialNum,
                "partNumber": selectedRow.partNumber,
                "snSetup":    this.snSetup,
                "snPwadmin":  this.snPwadmin,
                "accessType": this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType
            };

            this.$state.go( 'app.traceableconfiguration.tcdetail', params );
        }
    }

    getRangeGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialAssignService.getSerialColumn( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = false;
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        //gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        return gridConfig;
    }

    getReassignGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.serialAssignService.getReassignListColumns( lang );
        gridConfig.height = 400;
        gridConfig.editing = {
            "mode": 'row',
            // "allowUpdating": true,
            // "allowDeleting": true,
            // "allowAdding": true
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit',
            "editing.allowDeleting": 'vm.gridcanedit',
            "editing.allowAdding":   'vm.gridcanedit'
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };

        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoving', e );
            this.setReassignModified();
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' && e.dataField == 'serialNumber' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 40;
            }
            if ( e.parentType == 'dataRow' && e.dataField == 'partNumber' ) {
                e.editorOptions.maxLength = 50;
                e.editorElement.addClass( "uppercase" );
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            $log.info( 'onRowUpdating', e );
            let defer = jQuery.Deferred();
            this.validateReassignRow( e.data, defer, e );
            e.cancel = defer.promise();
        };
        gridConfig.onRowUpdated = ( e ) => {
            $log.info( 'onRowUpdated', e );
            this.setReassignModified();
        };
        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            let defer = jQuery.Deferred();
            this.validateReassignRow( e.data, defer, e );
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = ( e ) => {
            $log.info( 'onRowInserted', e );
            this.setReassignModified();
        };

        return gridConfig;
    }

    getIntCustGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialAssignService.getIntCustListColumns( lang, this.snSetup.custSnValidate );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );

            if ( e.dataField == "custSerialNumber" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.custSerialNumber = args.value;
                    // self.setHasChanged();
                    // self.recordEdited = true;
                };
            }
        };
        return gridConfig;
    }

    getBomPartRevisionGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialAssignService.getBomPartRevListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData( 0 )[0];
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    getCriticalView () {
        this.criticalView = [
            {
                "id":             "operator",
                "elementType":    "input",
                "displayLabelID": "OPERATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "operator",
                "helpdoc_key":    "OPERATOR"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "workOrderData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openWorkOrderFind",
                "ngBlurEventName":  "woChanged",
                "helpdoc_key":      "WORK_ORDER"
            },
            {
                "id":             "orderQty",
                "elementType":    "input",
                "displayLabelID": "WO_QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "workOrderData",
                "bindValue":      "orderQty",
                "helpdoc_key":    "Work_Order_QTY"
            },
            {
                "id":             "totAssign",
                "elementType":    "input",
                "displayLabelID": "TOTAL_SERIAL_ASSIGN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "totAssign",
                "helpdoc_key":    "TOTAL_SNS_ASSIGNED"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "workOrderData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openPartFind",
                "ngBlurEventName":  "partNumberChanged",
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":              "partRevision",
                "elementType":     "input",
                "displayLabelID":  "PART_REVISION",
                "isVisible":       true,
                "isReadOnly":      true,
                "isRequired":      false,
                "drawRedBorder":   false,
                "dataSourceName":  "workOrderData",
                "bindValue":       "partRevision",
                "maxlength":       20,
                "ngBlurEventName": "partRevChanged",
                "helpdoc_key":     "PART_REVISION"
            },
            {
                "id":             "phantomQty",
                "elementType":    "input",
                "displayLabelID": "PHANTOM_QTY_PER_ASSEMBLY",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "phantomQty",
            },
            {
                "id":             "totPhantomAssign",
                "elementType":    "input",
                "displayLabelID": "TOTAL_PHANTOM_SN_ASSIGN",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "totPhantomAssign"
            }
        ];
    }

    getStandardBU () {
        this.standardView = [
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "userData.businessUnitObj",
                "bindValue":      "businessUnit"
            },
            {
                "id":             "enterpriseIdentifier",
                "elementType":    "input",
                "displayLabelID": "ENTERPRISE_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "userData.businessUnitObj",
                "bindValue":      "enterpriseIdentifier"
            },
            {
                "id":             "issuingAgencyCode",
                "elementType":    "input",
                "displayLabelID": "ISSUING_AGENCY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "userData.businessUnitObj",
                "bindValue":      "issuingAgencyCode",
                "helpdoc_key":    "ISSUING_AGENCY_CODE"
            }

        ];
    }

    getStandardCU () {
        this.standardView = [
            {
                "id":                "customerNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER",
                "isVisible":         true,
                "isReadOnly":        this.userData.restrictCustomer,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "customerData",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "custChanged"
            },
            {
                "id":             "enterpriseIdentifier",
                "elementType":    "input",
                "displayLabelID": "ENTERPRISE_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "customerData",
                "bindValue":      "enterpriseIdentifier"
            },
            {
                "id":             "issuingAgencyCode",
                "elementType":    "input",
                "displayLabelID": "ISSUING_AGENCY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "customerData",
                "bindValue":      "issuingAgencyCode"
            }

        ];
    }

    getTccTop () {
        this.tccTopView = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind"
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openTccWorkOrderFind",
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openTccPartFind"
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     this.snSetup.revFromBomRecv == "N" ? false : true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "maxlength":      20,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "serialNumber"
            }
        ];
    }

    getTccMiddle () {
        this.tccMiddleView = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "receiverNum"
            }
        ];
    }

    getTccBottom () {
        this.tccBottomView = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "usePickList"
            },
            {
                "id":                "ulComments",
                "elementType":       "textarea",
                "displayLabelID":    "UPPER_LEVEL_COMMENTS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "tccData",
                "bindValue":         "ulComments",
                "ngChangeEventName": "updateComment",
                "zoomMemoEventName": "openZoomMemoForm",
            }
        ];
    }

    updateComment () {
        // Intentionally left blank, cannot be deleted
    }

    clickWarningOk () {
        angular.element( '#snAssignWarnModel' ).modal( 'hide' );
        if ( this.custSerialAssignFailed ) {
            angular.element( '#sfeIternalCustomerModal' ).modal( 'show' );
        } else {
            this.doFocus();
        }
    }

    clickWarningYes () {
        angular.element( '#sfeSnAssignYesNoModel' ).modal( 'hide' );
        if ( this.softValidateReassignRow ) {
            this.softValidateReassignRow = false;
            this.softValidateReassignRowConfirm = true;
            this.softValidateReassignRowFunc();
        } else if ( this.attemptedToAssign ) {
            this.attemptedToAssign = false;
            this.findFormLoaded.itemMasterControlForm = true;
            this.timeout(() => {
                checkItemMasterControl(this, this.workOrderData.partNumber, null, false);
            }, 0);
        } else if ( this.validatingPhantomPart ) {
            this.assignPhantomPart();
        } else if ( this.serialAddCancel ) {
            this.assignGridData = [];
            // this.assignDataIsModified = false;
            this.serialAddCancel = false;
        } else if ( this.serialQtyExceeded ) {
            this.serialQtyExceeded = false;
            this.addSerialRangeToGrid();
        } else if ( this.custSerialAssignFailed ) {
            this.userAcceptedWarningMsgs = true;
            this.custSerialAssignFailed = false;
            this.processAssign();
        } else if ( this.reassignQtyExceeded ) {
            this.reassignQtyExceeded = false;
            this.applyReassignUpdate();
        } else if ( this.processManualCheck ) {
            this.processManualCheck = false;
            this.proceedNoUid = true;
            this.processAssign();
        } else if ( this.assignRevDiffFlag ) {
            this.assignRevDiffFlag = false;
            this.proceedRevDiff = true;
            this.processAssign();
        } else if ( this.autoAssignSerialFlag ) {
            this.autoAssignSerialFlag = false;
            this.proceedNoUid = true;
            this.autoAssignSerials();
        } else if ( this.autoAssignRevDiffFlag ) {
            this.autoAssignRevDiffFlag = false;
            this.proceedRevDiff = true;
            this.autoAssignSerials();
        } else if ( this.reassignRevDiffFlag ) {
            this.reassignRevDiffFlag = false;
            this.proceedRevDiff = true;
            this.reassignApplyClick();
        } else if ( this.assignCancelFlag ) {
            this.assignCancelFlag = false;
            angular.element( '#sfeSnAssignRangeModal' ).modal( 'hide' );
        }
    }

    clickWarningNo () {
        angular.element( '#sfeSnAssignYesNoModel' ).modal( 'hide' );
        if ( this.validatingPhantomPart ) {
            this.workOrderData.partNumber = this.origWoPartNumber;
        }

        if (this.attemptedToAssign) {
            this.rejectedItemMasterControl = true;
            this.enableDisableFields();
        }

        this.softValidateReassignRow = false;
        this.softValidateReassignRowConfirm = false;
        this.softValidateReassignRowFunc = null;
        this.attemptedToAssign = false;
        this.validatingPhantomPart = false;
        this.serialQtyExceeded = false;
        this.serialAddCancel = false;
        this.reassignQtyExceeded = false;
        this.processManualCheck = false;
        this.autoAssignSerialFlag = false;
        this.autoAssignRevDiffFlag = false;
        this.assignRevDiffFlag = false;
        this.reassignRevDiffFlag = false;
        this.assignCancelFlag = false;
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    enableDisableFields () {
        let canEditPart = ( this.canEditThisPage && this.snSetup.allowPhantomSnAssign == 'T' && ( this.headerData.totAssign >= this.workOrderData.orderQty ) );
        this.lookUpUIElementById.partNumber.isReadOnly = !canEditPart;
        this.lookUpUIElementById.partNumber.drawRedBorder = ( canEditPart );

        this.lookUpUIElementById.phantomQty.isVisible = ( this.snSetup.allowPhantomSnAssign == 'T' );
        this.lookUpUIElementById.phantomQty.isReadOnly = ( this.viewOnly || !this.lookUpUIElementById.phantomQty.isVisible || this.itemMaster.itemType != 'P' );
        this.lookUpUIElementById.partRevision.isReadOnly = this.snSetup.revFromBomRecv == "N" ? false : true;
        this.lookUpUIElementById.totPhantomAssign.isVisible = ( this.snSetup.allowPhantomSnAssign == 'T' );

        this.canUnAssign = false;   //Disable button now. Enable on row selection change instead
        this.canAutoCustAssign = false; //Disable button now. Enable on row selection change instead
        this.canAutoAssign = ( this.canEditThisPage && this.itemMaster.autoGenSerialNumber == "S" && this.workOrderType && this.workOrderType.autoAssignSerialNumbers == "T" && !this.rejectedItemMasterControl && this.getSerialQtyToAssign() > 0);
        this.canManualAssign = ( this.canEditThisPage && ( this.itemMaster.autoGenSerialNumber == "O" || this.snPwadmin.allowManualSnAssign == "T" ) && !this.rejectedItemMasterControl && this.getSerialQtyToAssign() > 0);
        this.assignGridCanEdit = false;
        this.reassignGridCanEdit = this.canEditThisPage && !this.rejectedItemMasterControl;
        this.viewOnly = !this.canEditThispage && this.rejectedItemMasterControl;
    }

    openWorkOrderFind () {
        this.findFormLoaded.workOrderFindForm = true;
        this.timeout(() => {
            angular.element( '#WorkOrderFind' ).modal( 'show' );
            this.woFrom = 'main';
            openWorkOrderFindForm( this );
        }, 0);
    }

    openTccWorkOrderFind () {
        this.findFormLoaded.workOrderFindForm = true;
        this.timeout(() => {
            angular.element( '#WorkOrderFind' ).modal( 'show' );
            this.woFrom = 'tcc';
            openWorkOrderFindForm( this );
        }, 0);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        switch ( this.woFrom ) {
            case 'tcc':
                this.tccData.workOrder = selectedRow.workOrder;
                break;
            default:
                this.workOrderData.workOrder = selectedRow.workOrder;
                this.woChanged();
                break;
        }
    }

    woChanged () {
        $log.info( "woChanged" );
        if ( this.workOrderData && !this.isNullOrEmpty( this.workOrderData.workOrder ) && ( this.workOrderData.workOrder != this.currentWoNumber ) ) {
            var self = this;
            let params = {
                "workOrder":    this.workOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.serialAssignService.getWorkOrderData( params ).then( data => {
                $log.info("getWorkOrderData data: ", data);
                if ( data.message ) {
                    self.warningMessage = this.getVariMessage( data.message );
                    self.setActiveWorkOrder( {} );
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    if ( self.objectIsEmpty ( data.workOrder ) ) {
                        self.setActiveWorkOrder( {} );
                        self.warningMessage = self.vari[0].ENTER_VALID_VARIABLE;
                        self.warningMessage = self.warningMessage.replace( "%1%", self.vari[0].WORK_ORDER );
                        self.focusId = 'workOrder';
                        angular.element( '#snAssignWarnModel' ).modal( 'show' );
                    } else {
                        self.setActiveWorkOrder( data );
                    }
                }
            } );
        }
    }

    setActiveWorkOrder ( workOrderData ) {
        $log.info( "setActiveWorkOrder: ", workOrderData );
        let self = this;
        if ( this.objectIsEmpty( workOrderData ) ) {
            this.currentWoNumber = "";
            this.itemMaster = {};
            for ( let key in self.workOrderData.workOrder ) {
                self.workOrderData[key] = null;
            }
            this.workOrderType = {};
        } else {
            this.workOrderData = angular.copy( workOrderData.workOrder );
            this.workOrderType = angular.copy( workOrderData.workOrderType );
            this.currentWoNumber = this.workOrderData.workOrder;
            this.origWoPartNumber = this.workOrderData.partNumber;
            this.assignViewDataSources( this.criticalView, this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView );
            this.loadItemMaster().then( () => {
                self.loadSerialAssign();
                self.loadCustomerPart();
                self.getBuildUid();
            });
        }
    }

    loadCustomerPart() {
        if (this.workOrderData && this.workOrderData.customerId && this.itemMaster && this.itemMaster.partNumber) {
            let params = {
                "customerNumber": this.workOrderData.customerId,
                "partNumber":     this.itemMaster.partNumber,
                "businessUnit":   this.userData.businessUnit
            };
            this.serialAssignService.getCustomerPartRel(params).then( data => {
                $log.info("getCustomerPartRel result: ", data);
                if (data.message) {
                    self.warningMessage = this.getVariMessage( data.message );
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    this.customerPart = data.gCustomerParts;
                }
            });
        }
    }

    loadSerialAssign () {
        if ( this.workOrderData && !this.isNullOrEmpty( this.workOrderData.workOrder ) ) {
            var self = this;
            let params = {
                "workOrder":    this.workOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.serialAssignService.getSerialAssign( params ).then( data => {
                $log.info( "loadSerialAssign: ", data );
                if ( data.message ) {
                    self.warningMessage = this.getVariMessage( data.message );
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                    self.updateHeaderQtys();
                    angular.element( '#snAssign' ).trigger( 'click' );
                    self.enableDisableFields();
                }
            } );
        }
    }

    updateHeaderQtys () {
        this.headerData.totAssign = ( this.assignGridData.filter( function ( e ) {
            return e.itemType == 'Manufacturing' || e.itemType == 'Engineering';
        } ).length );

        this.headerData.totPhantomAssign = ( this.assignGridData.filter( function ( e ) {
            return e.itemType == 'Phantom';
        } ).length );
    }

    openPartFind () {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            this.partFrom = 'main';
            openPartNumberFindForm( this, true );
        }, 0);
    }

    openTccPartFind () {
        this.partFrom = 'tcc';
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        switch ( this.partFrom ) {
            case 'tcc':
                this.tccData.partNumber = selectedRow[0].partNumber;
                break;
            default:
                this.workOrderData.partNumber = selectedRow[0].partNumber;
                this.workOrderData.partRevision = selectedRow[0].partRevision;
                this.loadItemMaster();
                break;
        }
    }

    loadItemMaster () {
        let params = {
            "partNumber":   this.workOrderData.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        var self = this;
        return this.serialAssignService.getPartData( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = this.getVariMessage( data.message );
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else if ( self.objectIsEmpty ( data.itemMaster ) ) {
                self.warningMessage = self.vari[0].ENTER_VALID_VARIABLE;
                self.warningMessage = self.warningMessage.replace( "%1%", self.vari[0].PART_NUMBER );
                self.focusId = 'partNumber';
                self.workOrderData.partNumber = self.origWoPartNumber;
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                self.setActivePartNumber( data.itemMaster );
            }
        } );
    }

    setActivePartNumber ( itemMaster ) {
        if ( itemMaster.partNumber == this.origWoPartNumber ) {
            this.itemMaster = itemMaster;
            this.isPhantomPart = ( itemMaster.itemType == 'P' );
            this.setCurrentSerialPattern();
            this.enableDisableFields();
            this.setPartHold();
        } else if ( itemMaster.itemType == 'P' ) {
            this.focusId = 'partNumber';
            this.validatingPhantomPart = true;
            this.phantomPart = itemMaster;
            this.warningMessage = this.vari[0].PHANTOM_SERIAL_ASSIGN;
            this.warningMessage = this.warningMessage.replace( "%1%", itemMaster.partNumber );
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
        } else {
            this.workOrderData.partNumber = this.origWoPartNumber;
            this.headerData.phantomQty = 1;
            this.isPhantomPart = false;
            this.phantomPart = {};
            this.warningMessage = this.vari[0].PART_NOT_PHANTOM_OR_WO;
            this.focusId = 'partNumber';
            angular.element( '#snAssignWarnModel' ).modal( 'show' );
            this.enableDisableFields();
            this.setPartHold();
        }
    }

    setPartHold () {
        this.lookUpUIElementById.partNumber.isImportant = false;
        this.partIsOnHold = false;
        this.rejectedItemMasterControl = false;
        this.findFormLoaded.itemMasterControlForm = true;
        this.timeout(() => {
            checkItemMasterControl( this, this.itemMaster.partNumber, this.partHoldChecks, false ).then( result =>{
                if ( result && result.length > 0 ) {
                    for ( let i = 0; i < result.length; i++ ) {
                        if ( result[i] == this.enums.ITEM_MASTER_HOLD.ASSIGNSERIALS ) {
                            this.partIsOnHold = true;
                        }
                    }
                }
                this.lookUpUIElementById.partNumber.isImportant = this.partIsOnHold;
                this.enableDisableFields();
                if (this.partIsOnHold) {
                    this.focusId = 'workOrder';
                    this.doFocus();
                }
            });
        }, 0);
    }

    assignPhantomPart () {
        if ( this.validatingPhantomPart ) {
            this.validatingPhantomPart = false;
            this.itemMaster = angular.copy( this.phantomPart );
            this.isPhantomPart = true;
            this.phantomPart = {};
            this.setCurrentSerialPattern();
            this.enableDisableFields();
            this.setPartHold();

            // For phantom parts we need to check BOM to figure out the Phantom Qty Per Assy WR-III-35482-0004.08 - 0004.10
            let self = this;
            let params = {
                "workOrder":    this.workOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "llPartNumber": this.itemMaster.partNumber,
                "ulPartNumber": this.origWoPartNumber
            };
            this.serialAssignService.getTraceableBOMLower( params ).then ( ( data ) => {
                $log.info("getTraceableBOMLower: ", data);
                if ( data.message ) {
                    self.warningMessage = self.getVariMessage(data.message);
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    if ( data.snBOMLowerList && data.snBOMLowerList.length > 0 ) {
                        self.headerData.phantomQty = data.snBOMLowerList[0].llQuantity;
                    }
                }
            } );
        }
    }

    setCurrentSerialPattern () {
        this.currentSerialPattern = ( this.isPhantomPart || this.isNullOrEmptyString(this.workOrderData.snPattern) ) ? this.itemMaster.patternNumber : this.workOrderData.snPattern;
    }

    partNumberChanged () {
        this.loadItemMaster();
    }

    partRevChanged () {
        if ( this.snSetup.checkPartRev == "T" && !this.isNullOrEmpty( this.workOrderData.partRevision ) ) {
            if ( this.workOrderData.partRevision != this.itemMaster.partRevision ) {
                this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
                this.focusId = 'partRevision';
                angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            }
        }
    }

    openCustomerFind () {
        this.findFormLoaded.customerFindForm = true;
        this.timeout(() => {
            angular.element( '#customerQuery' ).modal( 'show' );
            openCustomerFindForm( this );
        }, 0);
    }

    customerFindFormGridClickOK ( selectedRows ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        if ( selectedRows && selectedRows.length > 0 ) {
            this.customerData.customerNumber = selectedRows[0].customer;
            this.custChanged();
        }
    }

    custChanged () {
        let params = {};
        params.customerNumber = this.customerData.customerNumber;
        params.businessUnit = this.userData.businessUnit;
        var self = this;
        this.serialAssignService.getCustomerData( params ).then( data => {
            $log.info( "custChanged: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                self.customerData = data.customer || {};
                $log.info( "customerData: ", self.customerData );
                self.uidChange();
            }
        } );
    }

    openOperationFind () {
        this.findFormLoaded.operationFindForm = true;
        this.timeout(() => {
            let opFindParams = {};
            opFindParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
            angular.element( '#OperationFind' ).modal( 'show' );
            openOperationFindForm ( this, opFindParams );
        }, 0);
    }

    selectOperationFind ( selectedRow ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        this.tccData.operationCode = selectedRow[0].operationCode;
    }

    unassignSerials () {
        $log.info( "unassignSerials" );

        let rowData = gridGetSelectedRowsDataAll( this.sfeSnAssignGridContainer );
        let serialNumberList = [];
        let self = this;

        if ( rowData.length > 0 ) {
            let serialNum = '';
            for ( let i = 0; i < rowData.length; i++ ) {
                serialNum = rowData[i].serialNum;
                let serialNumObj = {
                    "workOrder":        this.workOrderData.workOrder,
                    "businessUnit":     this.userData.businessUnit,
                    "configCreated":    null,
                    "operator":         this.userData.loginId,
                    "serialNum":        serialNum,
                    "partNumber":       this.itemMaster.partNumber,
                    "partRevision":     this.itemMaster.partRevision,
                    "itemType":         this.itemMaster.itemType,
                    "labelPrinted":     "F",
                    "custSerialNumber": "",
                    "assetId":          "",
                    "locateCode":       "",
                    "contract":         "",
                    "contractLine":     "",
                    "customerNumber":   "",
                    "concatenatedUid":  "",
                    "storedUid":        ""
                };
                serialNumberList.push( serialNumObj );
            }
        }

        let params = {
            "workOrder":         this.workOrderData.workOrder,
            "businessUnit":      this.userData.businessUnit,
            "operator":          this.userData.loginId,
            "partNumber":        this.itemMaster.partNumber,
            "partRevision":      this.itemMaster.partRevision,
            "serialAssignments": serialNumberList,
            "lotQuantity":       serialNumberList.length
        };

        this.serialAssignService.unassignSerialNumbersFromWO( params ).then ( ( data ) => {
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                self.snRangeGridData = [];
                self.workOrderData.partNumber = self.origWoPartNumber;
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                self.canUnAssign = false;
                self.updateHeaderQtys();
                self.enableDisableFields();
            }
        } );
    }

    isAssignGridDataMatchesWithServerSerialNumberList(serverSerialNumberList, assignGridData) {
        let isSerialListDirty = serverSerialNumberList.length != assignGridData.length;
        if (!isSerialListDirty) {
            serverSerialNumberList.forEach(nItem => {
                let found = assignGridData.find(oItem => {
                    return oItem.serialNum == nItem.serialNum;
                });
                if (!found) {
                    isSerialListDirty = true;
                }
            });
        }

        return !isSerialListDirty;
    }

    checkIfSerialListDirty(callBackIfNotDirty, callBackIdentity) {
        if (this.workOrderData && !this.isNullOrEmpty(this.workOrderData.workOrder)) {
            let self = this;
            let params = {
                "workOrder":    self.workOrderData.workOrder,
                "businessUnit": self.userData.businessUnit
            };
            self.serialAssignService.getSerialAssign(params).then(data => {
                if (data.message) {
                    self.warningMessage = self.getVariMessage(data.message);
                    angular.element('#snAssignWarnModel').modal('show');
                } else if (data.assignedSerialNumberList) {
                    if (self.isAssignGridDataMatchesWithServerSerialNumberList(data.assignedSerialNumberList, self.assignGridData)) {
                        callBackIfNotDirty();
                    } else {
                        self.messageDialogBoxService.show("SERIAL_NUMBERS_ALREADY_EXIST_FOR_THIS_WORK_ORDER_THAT_ARE_NOT_LISTED", self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            self.assignGridData = data.assignedSerialNumberList;
                            self.updateHeaderQtys();
                            if (callBackIdentity && callBackIdentity == 'RangeAdd') {
                                self.assignableSerialLotQty = self.getSerialQtyToAssign();
                            }
                            angular.element('#snAssign').trigger('click');
                            self.enableDisableFields();
                        });
                    }
                }
            });
        }
    }

    autoAssignSerials () {
        $log.info( "autoAssignSerials" );
        if (this.partIsOnHold) {
            this.warningMessage = this.vari[0].CANNOT_INITIATE_A_SERIAL_NUMBER_ASSIGNMENT_WHERE_THE_PART_NUMBER_IS_ON_HOLD_DO_YOU_WISH_TO_VIEW_HELD_DETAILS;
            this.attemptedToAssign = true;
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }
        if (this.getSerialQtyToAssign() > 0) {
            this.checkIfSerialListDirty(() => this.autoAssignSerialsInit());
        }
    }

    autoAssignSerialsInit() {
        this.autoAssignmentInProgress = true;
        let customerNum = null;
        let agencyCode = null;
        let enterpriseId = null;
        if ( this.buildUid ) {
            if ( this.choice == 'C' ) {
                customerNum = this.customerData.customerNumber;
                agencyCode = this.customerData.issuingAgencyCode;
                enterpriseId = this.customerData.enterpriseIdentifier;
            } else {
                agencyCode = this.userData.businessUnitObj.issuingAgencyCode;
                enterpriseId = this.userData.businessUnitObj.enterpriseIdentifier;
            }
            if ( agencyCode != 'D' || !enterpriseId ) {
                if ( !this.proceedNoUid ) {
                    this.autoAssignSerialFlag = true;
                    this.warningMessage = this.vari[0].NOUID_GENERATION;
                    angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                    return;
                }
            }
        }
        if ( !this.proceedRevDiff && this.snSetup.checkPartRev == "T" &&
                !this.isNullOrEmpty( this.workOrderData.partRevision ) &&
                this.workOrderData.partRevision != this.itemMaster.partRevision ) {
            this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
            this.focusId = 'workOrder';
            this.autoAssignRevDiffFlag = true;
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }
        this.autoGenerateSerialNumbers ( [], customerNum );
    }

    printSerialLabels () {
        $log.info( "printSerialLabels" );
    }

    getSerialQtyToAssign () {
        if ( this.isPhantomPart ) {
            return ( this.headerData.phantomQty * this.workOrderData.orderQty ) - this.headerData.totPhantomAssign;
        } else {
            return ( this.workOrderData.orderQty - this.headerData.totAssign );
        }
    }

    openManualAssign() {
        this.checkIfSerialListDirty(() => this.openManualAssignInit());
    }

    openManualAssignInit ( val ) {
        this.autoAssignmentInProgress = false;
        this.snRangeGridData = [];
        this.rangePattern = "";
        this.rangeStart = "";
        this.rangeEnd = "";
        this.totalSerialAssign = 0;
        this.proceedNoUid = false;
        this.rangeLotQty = ( this.isPhantomPart ) ? ( this.headerData.phantomQty * this.workOrderData.orderQty ) : this.workOrderData.orderQty;
        this.assignableSerialLotQty = this.getSerialQtyToAssign();

        if (this.partIsOnHold) {
            this.warningMessage = this.vari[0].CANNOT_INITIATE_A_SERIAL_NUMBER_ASSIGNMENT_WHERE_THE_PART_NUMBER_IS_ON_HOLD_DO_YOU_WISH_TO_VIEW_HELD_DETAILS;
            this.attemptedToAssign = true;
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }

        if ( this.workOrderData ) {
            this.rangePattern = this.currentSerialPattern;
        }

        this.rangeFrom = val;
        angular.element( '#sfeSnAssignRangeModal' ).modal( 'show' );
    }

    manualAssignOkClick () {
        angular.element( '#sfeSnAssignRangeModal' ).modal( 'hide' );
        this.checkIfSerialListDirty(() => this.manualAssignOkClickInit());
    }

    manualAssignOkClickInit () {
        if ( this.itemMaster.promptCustSnInfo == 'T' && ( this.workOrderData.orderQty == 1 || this.itemMaster.allowQtyGreaterThanOne == 'T' ) ) {
            angular.element( '#sfeIternalCustomerModal' ).modal( 'show' );
        } else {
            this.processAssign();
        }
    }

    manualAssignCancelClick() {
        if ( this.totalSerialAssign > 0 ) {
            this.warningMessage = this.vari[0].SERIAL_ASSIGN_CANCEL;
            this.assignCancelFlag = true;
            this.focusId = "manualAssignOK";
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        } else {
            angular.element( '#sfeSnAssignRangeModal' ).modal( 'hide' );
        }
    }

    internalCustomerOkClick () {
        if ( this.simpleValidateInternalCustomerData() ) {
            angular.element( '#sfeIternalCustomerModal' ).modal( 'hide' );
            this.processAssign();
        }
    }

    simpleValidateInternalCustomerData () {
        if ( this.snSetup.custSnValidate === "N" || this.snSetup.custSnValidate === "O" ) {
            return true; // value not required
        }

        let rowData = {};
        for ( let i = 0; i < this.snRangeGridData.length; i++ ) {
            rowData = this.snRangeGridData[i];
            if ( this.isNullOrEmpty( rowData.custSerialNumber ) ) {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0].CUSTOMER_SERIAL_NUMBER );
                angular.element( "#snAssignWarnModel" ).modal( "show" );
                return false;
            }
        }

        return true;
    }

    processAssign () {
        let serialNumberList = [];
        let rowData = {};
        let customerNum = null;
        let agencyCode = null;
        let enterpriseId = null;
        let field;
        if ( this.buildUid ) {
            if ( this.choice == 'C' ) {
                customerNum = this.customerData.customerNumber;
                agencyCode = this.customerData.issuingAgencyCode;
                enterpriseId = this.customerData.enterpriseIdentifier;
                field = "customer";
            } else {
                agencyCode = this.userData.businessUnitObj.issuingAgencyCode;
                enterpriseId = this.userData.businessUnitObj.enterpriseIdentifier;
                field = "businessUnit";
            }
            if ( agencyCode != 'D' || !enterpriseId ) {
                if ( !this.proceedNoUid ) {
                    this.processManualCheck = true;
                    this.focusId = field;
                    this.warningMessage = this.vari[0].NOUID_GENERATION;
                    angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                    return;
                }
            }
        }
        if ( !this.proceedRevDiff && this.snSetup.checkPartRev == "T" &&
                    !this.isNullOrEmpty( this.workOrderData.partRevision ) &&
                    this.workOrderData.partRevision != this.itemMaster.partRevision ) {
            this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
            this.focusId = 'workOrder';
            this.assignRevDiffFlag = true;
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }

        for ( let i = 0; i < this.snRangeGridData.length; i++ ) {
            // serialNum = this.snRangeGridData[i].serialNumber;
            rowData = this.snRangeGridData[i];
            let uids;
            if (enterpriseId && agencyCode == 'D') {
                uids = this.generateUid(enterpriseId, agencyCode, this.itemMaster.partNumber, rowData.serialNumber);
            } else {
                uids = {
                    "storedUid":       "",
                    "rawUid":          "",
                    "concatenatedUid": ""
                };
            }
            let serialNumObj = {
                "workOrder":        this.workOrderData.workOrder,
                "businessUnit":     this.userData.businessUnit,
                "configCreated":    null,
                "operator":         this.userData.loginId,
                "serialNum":        rowData.serialNumber,
                "partNumber":       this.itemMaster.partNumber,
                "partRevision":     this.itemMaster.partRevision,
                "itemType":         this.itemMaster.itemType,
                "labelPrinted":     "F",
                "custSerialNumber": rowData.custSerialNumber ? rowData.custSerialNumber : "",
                "assetId":          rowData.assetId ? rowData.assetId : "",
                "locateCode":       rowData.locateCode ? rowData.locateCode : "",
                "contract":         rowData.contract ? rowData.contract : "",
                "contractLine":     rowData.contractLine ? rowData.contractLine : "",
                "customerNumber":   rowData.customerNumber ? rowData.customerNumber : "",
                "concatenatedUid":  uids.concatenatedUid,
                "storedUid":        uids.storeUid,
                "rawUid":           uids.rawUid
            };
            serialNumberList.push( serialNumObj );
        }
        this.assignSerialNumbersToWO ( serialNumberList, customerNum );
    }

    getEncodedIssuingAgencyCode (issuingAgencyCode) {
        switch (issuingAgencyCode) {
            case "D":
                return '17V';
            case "LD":
                return '7L';
            case "UN":
                return '12V';
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
            case "8":
            case "9":
                return '3V';
            default:
                return '';
        }
    }

    generateUid(enterpriseIdentifier, issuingAgencyCode, partNumber, serialNumber) {
        let uidDelimiter = '\x1D';
        if (this.userData.businessUnitObj.uidDelimiter) {
            uidDelimiter = this.userData.businessUnitObj.uidDelimiter;
        }
        let encodedIssuingAgencyCode = this.getEncodedIssuingAgencyCode();
        return {
            "storedUid":       "[}>06" + encodedIssuingAgencyCode + enterpriseIdentifier + '1P' + partNumber + 'S' + serialNumber,
            "rawUid":          "[)>06" + encodedIssuingAgencyCode + enterpriseIdentifier + uidDelimiter + '1P' + partNumber + uidDelimiter + 'S' + serialNumber + '\x1E\x04',
            "concatenatedUid": "[}>06" + issuingAgencyCode + partNumber + serialNumber
        };
    }

    serialRangeClear () {
        if (!this.currentSerialPattern) {
            this.rangePattern = null;
        }
        this.rangeStart = null;
        this.rangeEnd = null;
    }

    serialRangeRemove () {
        // this.snRangeGridData = [];
        // this.totalSerialAssign = 0;
        let dataGrid = getGridInstance(this.sfeSnRangeGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            let index = this.snRangeGridData.indexOf(row);
            if (index != -1) {
                this.snRangeGridData.splice(index, 1);
                this.totalSerialAssign--;
            }
        }
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.snRangeGridData.map(item => item.serialNumber),
                    "quantity":              -1,
                    "serialPattern":         this.rangePattern,
                    "moduleType":            'G',
                    "partNumber":            this.workOrderData.partNumber,
                    "checkDupPnSn":          this.itemMaster.serialNumberUniqueness,
                    "snUniqueOrSnPn":        this.snSetup.snUniqueOrSnPn,
                    "businessUnit":          this.userData.businessUnit
                };
                this.dataService.validateSerialNumbers(params).then(data => {
                    if (data.data.message) {
                        switch (data.data.messageCode) {
                            case 4:
                                this.warningMessage = this.vari[0].SERIAL_ALREADY_EXISTS;
                                this.focusId = 'ARM_StartSn';
                                angular.element( '#snAssignWarnModel' ).modal( 'show' );
                                break;
                            default:
                                this.invalidSerialRange = true;
                                this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                                if (data.data.message == 'SERIAL_IS_TOO_LONG') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                                } else if (data.data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.data.errorPattern);
                                }
                        }
                    } else {
                        // for (let serial of data.data.serialNumbers) {
                        //     this.snRangeGridData.push({
                        //         "serialNumber": serial
                        //     });
                        // }
                        // this.totalSerialAssign = this.snRangeGridData.length;
                        //user sn setup validations
                        this.serialNumbersToAdd = data.data.serialNumbers;

                        if ( this.assignableSerialLotQty < ( this.serialNumbersToAdd.length + this.snRangeGridData.length ) ) {
                            switch ( this.snGtrThanWoQty ) {
                                case "N": // no message
                                    this.addSerialRangeToGrid();
                                    break;
                                case "M": // warning message
                                    this.serialQtyExceeded = true;
                                    this.warningMessage = this.vari[0].SERIAL_QTY_EXCEEDS_YES_NO;
                                    angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                                    break;
                                case "P": // prevent
                                    this.warningMessage = this.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                                    break;
                            }
                        } else {
                            this.addSerialRangeToGrid();
                        }
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    serialRangeAdd() {
        this.checkIfSerialListDirty(() => this.serialRangeAddInit(), 'RangeAdd');
    }

    serialRangeAddInit () {
        $log.info( "serialRangeAdd" );
        // snRangeGridData
        let self = this;

        if ( this.userData.businessUnitObj.activateSnSpecialChars == "T" && !( this.itemMaster.allowSnSpecialChars == 'T' ) ) {
            // check against forbidden characters
            let regExp = this.regexFromCommaList( this.userData.businessUnitObj.specialCharacters );
            if ( regExp.test( this.rangePattern ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                this.focusId = "ARM_SnPattern";
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
                return;
            }
            if ( regExp.test( this.rangeStart ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                this.focusId = "ARM_StartSn";
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
                return;
            }
            if ( regExp.test( this.rangeEnd ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.focusId = "ARM_EndSn";
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
                return;
            }
        }

        let params = {
            "serialPattern":                     this.rangePattern,
            "startingSerial":                    this.rangeStart,
            "endingSerial":                      this.rangeEnd,
            "quantity":                          0, // let the serial range function determine the Qty being added
            "businessUnit":                      this.userData.businessUnit,
            "moduleType":                        "G",
            "checkDupPnSn":                      this.itemMaster.serialNumberUniqueness,
            "snUniqueOrSnPn":                    this.snSetup.snUniqueOrSnPn,
            "partNumber":                        this.workOrderData.partNumber,
            "checkEndingSnOfItemMasterExceeded": true,
            "endingSnOfItemMaster":              this.itemMaster.endingSerialNumber
        };

        this.dataService.getSerialNumberRange( params ).then( data => {
            $log.info( "getSerialNumberRange: ", data );
            if ( data.data.message ) {
                self.invalidSerialRange = true;
                switch ( data.data.messageCode ) {
                    case 1: {
                        if (data.data.message == "SN_MET_ENDING_SN_THRESHOLD") {
                            self.warningMessage = self.vari[0].SN_MET_ENDING_SN_THRESHOLD_MANUAL;
                        } else {
                            let msg = self.vari[0].SN_END_MATCH_EXPECTED;
                            self.warningMessage = msg.replace( "%1%", data.data.messageText );
                        }
                        break;
                    }
                    case 2: {
                        self.warningMessage = self.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    }
                    case 3: {
                        self.warningMessage = self.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    }
                    case 4: {
                        self.warningMessage = self.vari[0].SERIAL_ALREADY_EXISTS;
                        break;
                    }
                    case 5: {
                        self.warningMessage = data.data.message + " " + data.data.messageText;
                        break;
                    }
                    case 6: {
                        self.invalidSerialRangeMessage = self.vari[0][data.data.message] + " " + data.data.messageText;
                        break;
                    }
                    default: {
                        self.warningMessage = this.getVariMessage(data.data.message);
                        break;
                    }
                }
                self.focusId = 'ARM_StartSn';
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                self.serialNumbersToAdd = data.data.serialNumbers;

                if ( self.assignableSerialLotQty < ( self.serialNumbersToAdd.length + self.snRangeGridData.length ) ) {
                    switch ( self.snGtrThanWoQty ) {
                        case "N": // no message
                            self.addSerialRangeToGrid();
                            break;
                        case "M": // warning message
                            self.serialQtyExceeded = true;
                            self.warningMessage = self.vari[0].SERIAL_QTY_EXCEEDS_YES_NO;
                            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                            break;
                        case "P": // prevent
                            self.warningMessage = self.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                            angular.element( '#snAssignWarnModel' ).modal( 'show' );
                            break;
                    }
                } else {
                    self.addSerialRangeToGrid();
                }
            }
        } );
    }

    addSerialRangeToGrid () {
        this.serialNumbersToAdd.forEach( serialNum => {
            let serialNumObj = {
                "serialNumber": serialNum
            };
            this.snRangeGridData.push( serialNumObj );
        } );

        this.totalSerialAssign = this.snRangeGridData.length;
        this.serialNumbersToAdd = [];
    }

    cancelAddSerials () {
        this.serialAddCancel = true;
        this.warningMessage = this.vari[0].SN_ASSIGN_CANCEL_CONTINUE;
        angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
    }

    assignSerialNumbersToWO ( serialNumberList, customerNum ) {
        let self = this;

        let params = {
            "workOrder":               this.workOrderData.workOrder,
            "businessUnit":            this.userData.businessUnit,
            "operator":                this.userData.loginId,
            "partNumber":              this.itemMaster.partNumber,
            "partRevision":            this.itemMaster.partRevision,
            "customerNumber":          customerNum,
            "serialAssignments":       serialNumberList,
            "lotQuantity":             serialNumberList.length,
            "userAcceptedAllWarnings": this.userAcceptedWarningMsgs,
            "autoAssigned":            this.autoAssignmentInProgress
        };

        this.serialAssignService.assignSerialNumbersToWO( params ).then ( ( data ) => {
            if ( data.message ) {
                if ( data.messageType == "WARNING" ) { // failed validation check
                    self.handleCustSerialValidationFail( data.message );
                } else if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    self.warningMessage = data.message;
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                }
            } else {
                self.snRangeGridData = [];
                self.workOrderData.partNumber = self.origWoPartNumber;
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                self.updateHeaderQtys();
                self.enableDisableFields();
                if (self.assignGridData && self.assignGridData.length > 0) {
                    self.autoOpenCreateConfig( self.assignGridData );
                }
            }
        } );
        this.proceedNoUid = false;
        this.proceedRevDiff = false;
    }

    autoGenerateSerialNumbers ( serialNumberList, customerNum ) {
        this.proceedNoUid = false;

        let params = {
            "workOrder":               this.workOrderData.workOrder,
            "businessUnit":            this.userData.businessUnit,
            "operator":                this.userData.loginId,
            "partNumber":              this.itemMaster.partNumber,
            "partRevision":            this.itemMaster.partRevision,
            "customerNumber":          customerNum,
            "serialAssignments":       serialNumberList,
            "lotQuantity":             this.getSerialQtyToAssign(),
            "userAcceptedAllWarnings": this.userAcceptedWarningMsgs
        };

        this.serialAssignService.autoGenerateSerialNumbers( params ).then ( ( data ) => {
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                this.snRangeGridData = data.serialAssignments;
                for (let i = 0; i < this.snRangeGridData.length; i++) {
                    this.snRangeGridData[i].serialNumber = this.snRangeGridData[i].serialNum;
                }
                if (this.itemMaster.promptCustSnInfo == 'T' && (this.workOrderData.orderQty == 1 || this.itemMaster.allowQtyGreaterThanOne == 'T')) {
                    angular.element('#sfeIternalCustomerModal').modal('show');
                } else {
                    this.processAssign();
                }
            }
        } );
        this.proceedNoUid = false;
        this.proceedRevDiff = false;
    }

    reassignSerialNumbersToWO ( serialNumberList ) {
        let self = this;

        let params = {
            "workOrder":               this.workOrderData.workOrder,
            "businessUnit":            this.userData.businessUnit,
            "operator":                this.userData.loginId,
            "partNumber":              this.itemMaster.partNumber,
            "partRevision":            this.itemMaster.partRevision,
            "serialAssignments":       serialNumberList,
            "lotQuantity":             this.getSerialQtyToAssign(),
            "userAcceptedAllWarnings": this.userAcceptedWarningMsgs
        };

        this.serialAssignService.reassignSerialNumbersToWO( params ).then ( ( data ) => {
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                    if (data.messageData) {
                        self.warningMessage = self.warningMessage.replace("%1%", data.messageData);
                    }
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    self.warningMessage = data.message;
                    if (data.messageData) {
                        self.warningMessage = self.warningMessage.replace("%1%", data.messageData);
                    }
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                }
            } else {
                self.reassignGridData = [];
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                self.updateHeaderQtys();
                self.enableDisableFields();
            }
        } );
        this.proceedRevDiff = false;
    }

    handleCustSerialValidationFail ( message ) {
        this.custSerialAssignFailed = true;
        this.userAcceptedWarningMsgs = false;
        if ( this.snSetup.custSnValidate == "L" ) {
            if ( this.snSetup.csnUniqOrSnPn == "P" ) {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_PNSN_EXISTS_YESNO;
            } else {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_SN_EXISTS_YESNO;
            }
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
        } else {
            if ( this.snSetup.csnUniqOrSnPn == "P" ) {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_PNSN_EXISTS;
            } else {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_SN_EXISTS;
            }
            this.warningMessage = this.warningMessage.replace( "%1%", message );
            angular.element( '#snAssignWarnModel' ).modal( 'show' );
        }
    }

    autoOpenCreateConfig ( selectedRows ) {
        if ( this.snSetup && this.snSetup.autoCreateConfiguration === 'T' && this.isConfigurationRequired() && this.workOrderType && this.workOrderType.suppressAutoCreateTc === 'F' ) {
            this.openCreateConfig( selectedRows );
        }
    }

    canCreateConfiguration ( selectedRows ) {
        return ( this.canEditThisPage && this.isConfigurationRequired() && this.snPwadmin.allowCreateNewConfig === 'T' && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
    }

    hasAllSerialsWithoutConfiguration ( selectedRows ) {
        let createConfig = true;
        for ( let i = 0; i < selectedRows.length && createConfig; i++ ) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if ( createConfig && selectedRows.length == 0 ) {
            createConfig = false;
        }
        return createConfig;
    }

    isConfigurationRequired () {
        if ( this.itemMaster && this.itemMaster.configurationRequired === 'T' ) {
            return true;
        } else {
            return false;
        }
    }

    resetCreateConfigData () {
        this.tccData.workOrder = this.workOrderData.workOrder;
        this.tccData.partNumber = this.workOrderData.partNumber;
        this.tccData.partRevision = this.workOrderData.partRevision ? this.workOrderData.partRevision : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        this.tccData.serialNumber = '';
        this.tccData.serialNumberList = [];
        this.tccData.quantity = 1;
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        this.tccData.operationCode = '';
        this.tccData.serialNumberList = [];
    }

    openCreateConfigManual () {
        let dataGrid = getGridInstance( this.sfeSnAssignGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.initCreateConfig( selectedRows );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    openCreateConfig ( selectedRows ) {
        this.initCreateConfig( selectedRows );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    initCreateConfig ( selectedRows ) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig () {
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder = this.workOrderData.workOrder;
        this.tccData.partNumber = this.workOrderData.partNumber;
        this.tccData.partRevision = this.workOrderData.partRevision ? this.workOrderData.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When qty = 1 and workOrdser is serialized
        if ( selectedRows.length == 1 && selectedRows[0].serialNum ) {
            this.tccData.serialNumber = selectedRows[0].serialNum;
            this.tccData.serialNumberList.push( this.tccData.serialNumber );
            //this.lookUpUIElementById.tccSerialNumber.isVisible = true;
        } else if ( selectedRows ) {
            this.tccData.serialNumber = "";
            for ( let key in selectedRows ) {
                if ( selectedRows[key].serialNum ) {
                    this.tccData.serialNumberList.push( selectedRows[key].serialNum );
                }
            }
        }
        this.tccData.quantity = 1;
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        if ( this.snSetup && this.snSetup.activateTraceItemConfig == 'T' ) {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
            this.lookUpUIElementById.tccLotCode.isReadOnly = true;
            this.lookUpUIElementById.tccDateCode.isReadOnly = true;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = true;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = true;
            this.lookUpUIElementById.tccReceiverNum.isReadOnly = true;
        } else {
            this.lookUpUIElementById.tccLotCode.isReadOnly = false;
            this.lookUpUIElementById.tccDateCode.isReadOnly = false;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = false;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = false;
            this.lookUpUIElementById.tccReceiverNum.isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        this.getUserPreference().then( () => {
            if ( this.enableDefaultOperationCodeForNewTC && this.promptWhenSNAssignTCCreateIsInited ) {
                this.warningMessage = this.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
                angular.element( '#warningMessYesNoSerialAssign' ).modal( 'show' );
            } else if ( this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( true );
            } else if ( !this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( false );
            }
        } );
    }

    retrievePartRev () {
        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.workOrderData.workOrder,
            "partNumber":   this.workOrderData.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.workOrderData.partRevision
        };
        return this.serialAssignService.getConfigurationPartRev( params ).then( data =>{
            this.configurationPartRev = data.partRev ? data.partRev : this.snSetup.substPartRev;
            if ( data.message ) {
                if ( data.message == "NO_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    angular.element( '#noTcBomWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "SINGLE_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.partRevWarningMessage = this.partRevWarningMessage.replace( "%1%", this.configurationPartRev );
                    angular.element( '#singleTcBomWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "MULTIPLE_TC_BOM_FOUND" ) {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    if (this.snBOMUpperList.length > 0) {
                        if (this.hasOnlyOneExactMatchingBom()) {
                            this.createConfig(true);
                        } else {
                            angular.element( '#bomPartRevisionModal' ).modal( 'show' );
                            getGridInstance(this.selectBOMPartRevContainer).clearSelection();
                            getGridInstance(this.selectBOMPartRevContainer).selectRows(this.snBOMUpperList[0], false);
                            this.configurationPartRev = this.snBOMUpperList[0].ulPartRev;
                        }
                    }
                } else {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                this.createTCConfig();
            }
        } );
    }

    hasOnlyOneExactMatchingBom() {
        return this.snBOMUpperList.length == 1
                && this.snBOMUpperList[0].ulPartNumber == this.workOrderData.partNumber
                && this.snBOMUpperList[0].ulPartRev == this.workOrderData.partRevision
                && this.snBOMUpperList[0].workOrder == this.workOrderData.workOrder ;
    }

    noTcBomModalResponseYes () {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse () {
        angular.element( '#noTcBomWarningMessYesNo' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    singleTcBomWarningResponse () {
        angular.element( '#singleTcBomWarningMessYesNo' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    singleTcBomModalResponseYes () {
        this.createTCConfig();
    }

    getUserPreference () {
        let params = {
            "loginId": this.userData.loginId,
        };
        return this.dataService.getUserPref( params ).then( result =>{
            if ( result.data.ldata ) {
                let userPrefdata = JSON.parse( result.data.ldata );
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
            }
        } );
    }

    useTraceableBOM ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        angular.element( '#warningMessYesNoUseTraceableBom' ).modal( 'hide' );
        this.createConfig( true );
    }

    useDefaultOpCode ( confirmUse ) {
        if ( !confirmUse || !this.defaultOperationCode || this.defaultOperationCode === "") {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        angular.element( '#warningMessYesNoSerialAssign' ).modal( 'hide' );
    }

    createTCConfig () {
        $log.info( "createTCConfig" );
        // if ( this.snSetup.useAllRevsWhenUsingBom == "T" && this.tccData.workOrder == "N/A" ) {
        //     let params = {
        //         "workOrder":    this.tccData.workOrder,
        //         "businessUnit": this.userData.businessUnit,
        //         "partNumber":   this.tccData.partNumber
        //     };
        //     this.serialAssignService.getTraceableBOMUpper( params ).then ( ( data ) => {
        //         $log.info( "getTraceableBOMUpper: ", data );
        //         if ( data.message ) {
        //             this.warningMessage = this.getVariMessage( data.message );
        //             angular.element( '#snAssignWarnModel' ).modal( 'show' );
        //         } else {
        //             if ( data.snBOMUpperList.length > 0 ) {
        //                 this.snBOMUpperList = data.snBOMUpperList;
        //                 this.bomPartRevExits = true;
        //                 angular.element( '#bomPartRevisionModal' ).modal( 'show' );
        //             } else {
        //                 this.createConfig();
        //             }
        //         }
        //     } );
        // } else {
        this.createConfig();
        // }
    }

    createConfig ( useTraceableBomConfirmed ) {
        $log.info( "createConfig" );
        //Ask user to use traceable config BOM
        if ( !useTraceableBomConfirmed ) {
            if ( this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T' ) {
                angular.element( '#warningMessYesNoUseTraceableBom' ).modal( 'show' );
                this.warningMessage = this.vari[0].DO_YOU_WANT_TO_USE_BOM;
                return;
            }
        }
        let params = angular.copy( this.tccData );
        if ( this.bomPartRevExits ) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.workOrderData.partRevision ? this.workOrderData.partRevision : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        let self = this;
        this.serialAssignService.createTc( params ).then ( ( data ) => {
            $log.info( "createTc: ", data );
            if ( data.message ) {
                if ( data.message == "INVALID_OPERATION_CODE" ) {
                    if ( self.snSetup.operationValidate === 'V' || self.snSetup.operationValidate === 'N' ) {
                        self.validationWarningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
                        self.tccData.operationCode = "";
                        self.operationCodeField = true;
                        angular.element( '#validationWarningMess' ).modal( 'show' );
                    } else if ( self.snSetup.operationValidate === 'L' ) {
                        self.validationWarningMessage = self.vari[0].SOFT_OPERATION_CODE_YES_NO;
                        self.operationCodeField = true;
                        angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                    } else {
                        self.validationWarningMessage = self.vari[0].INVALID_OPERATION_CODE;
                        angular.element( '#validationWarningMess' ).modal( 'show' );
                    }
                } else if ( data.message == "NO_TRACEABLE_BOM_FOR_PN" ) {
                    self.validationWarningMessage = self.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    self.NO_TRACEABLE_BOM_FOR_PN = true;
                    angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                } else {
                    self.warningMessage = this.getVariMessage( data.message );
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                }
            } else {
                angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
                angular.element('#snAssign').trigger('click');
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
            }
        } );
    }

    cancelPartRevSelect () {
        angular.element( '#bomPartRevisionModal' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    partRevFromModal () {
        this.createConfig(true);
    }

    warningResponse () {
        if ( this.operationCodeField ) {
            if ( this.snSetup.operationValidate === 'L' ) {
                angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                    $( '#operationCode' ).focus();
                } );
            } else {
                angular.element( '#validationWarningMess' ).on( 'hidden.bs.modal', ( e ) => {
                    $( '#operationCode' ).focus();
                } );
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            angular.element( '#validationWarningMessYesNo' ).modal( 'hide' );
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes () {
        if ( this.operationCodeField ) {
            angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                $( '#operationCode' ).blur();
            } );
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            angular.element( '#validationWarningMessYesNo' ).modal( 'hide' );
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    setReassignModified () {
        $log.info('setReassignModified');
        this.reassignModified = ( this.reassignGridData.length > 0 );
        this.reassignCount = this.reassignGridData.length;
    }

    validateReassignRow ( row, defer, e ) {
        $log.info( "validateReassignRow" );
        let self = this;
        row.serialNumber = row.serialNumber.toUpperCase();
        row.partNumber = row.partNumber.toUpperCase();
        let params = {
            "serialnum":    row.serialNumber,
            "partNumber":   row.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getGSerialAssignRecord( params ).then( data => {
            if ( data.data.message ) {
                self.warningMessage = data.data.message;
                angular.element( "#snAssignWarnModel" ).modal( "show" );
                defer.reject( "Attempting to Validate Reassign record" );
                e.cancel = true;
            } else {
                if ( (data.data.serialAssign && data.data.serialAssign.workOrder != "") || (this.snSetup.snValidate === 'O' || (this.snSetup.snValidate === 'L' && this.softValidateReassignRowConfirm)) ) {
                    this.softValidateReassignRowConfirm = false;
                    this.softValidateReassignRowFunc = null;
                    let cntExceeded = ( self.getSerialQtyToAssign() <= self.reassignGridData.length );
                    if ( self.snGtrThanWoQty == "P" && cntExceeded ) {
                        self.warningMessage = self.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                        angular.element( '#snAssignWarnModel' ).modal( 'show' );
                        defer.reject( self.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY );
                    } else {
                        if (data.data.serialAssign && data.data.serialAssign.workOrder) {
                            row.prevWorkOrder = data.data.serialAssign.workOrder;
                        }
                        defer.resolve();
                    }
                } else {
                    if (this.snSetup.snValidate === 'V') {
                        self.warningMessage = self.vari[0].PLEASE_ENTER_A_VALID_SERIAL_NUMBER_PART_NUMBER_COMBINATION_BEFORE_CONTINUING;
                        angular.element( "#snAssignWarnModel" ).modal( "show" );
                        defer.reject( self.warningMessage );
                    } else {
                        this.softValidateReassignRowFunc = () => {
                            this.validateReassignRow(row, defer, e);
                        };
                        this.softValidateReassignRow = true;
                        this.warningMessage = self.vari[0].THE_SERIAL_NUMBER_PART_NUMBER_COMBINATION_ENTERED_DOES_NOT_EXIST_DO_YOU_WANT_TO_CONTINUE;
                        angular.element( "#sfeSnAssignYesNoModel" ).modal( "show" );
                    }
                }
            }
        } );
    }

    reassignCancelClick () {
        this.reassignGridData = [];
        this.setReassignModified();
    }

    reassignApplyClick () {
        let cntExceeded = ( this.getSerialQtyToAssign() < this.reassignGridData.length );
        this.reassignQtyExceeded = false;

        if ( !this.proceedRevDiff && this.snSetup.checkPartRev == "T" &&
                !this.isNullOrEmpty( this.workOrderData.partRevision ) &&
                this.workOrderData.partRevision != this.itemMaster.partRevision ) {
            this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
            this.focusId = 'workOrder';
            this.reassignRevDiffFlag = true;
            angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }
        if ( cntExceeded ) {
            switch ( this.snGtrThanWoQty ) {
                case "N": // no message
                    this.applyReassignUpdate();
                    break;
                case "M": // warning message
                    this.reassignQtyExceeded = true;
                    this.warningMessage = this.vari[0].SERIAL_QTY_EXCEEDS_YES_NO;
                    angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                    break;
                case "P": // prevent
                    this.warningMessage = this.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                    angular.element( '#snAssignWarnModel' ).modal( 'show' );
                    break;
            }
        } else {
            this.applyReassignUpdate();
        }
    }

    applyReassignUpdate () {
        let serialNumberList = [];
        let rowData = {};

        for ( let i = 0; i < this.reassignGridData.length; i++ ) {
            rowData = this.reassignGridData[i];
            let serialNumObj = {
                "workOrder":        this.workOrderData.workOrder,
                "businessUnit":     this.userData.businessUnit,
                "configCreated":    null,
                "operator":         this.userData.loginId,
                "serialNum":        rowData.serialNumber,
                "partNumber":       rowData.partNumber,
                "partRevision":     this.itemMaster.partRevision,
                "itemType":         this.itemMaster.itemType,
                "labelPrinted":     "F",
                "custSerialNumber": "",
                "assetId":          "",
                "locateCode":       "",
                "contract":         "",
                "contractLine":     "",
                "customerNumber":   "",
                "concatenatedUid":  "",
                "storedUid":        ""
            };
            serialNumberList.push( serialNumObj );
        }
        this.reassignSerialNumbersToWO ( serialNumberList );
    }

    // ToDo: rjw 6/21/18 requirements missing for the functionality of this button.  Discuss w/Badri & Jim, deferred. Unsure if we even need this any longer
    // openSerialRangeReassign () {
    // }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default SerialAssignController;
