'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridClearFilter, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor ( tcDetailService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain ) {
        super( 'tcDetail', dataService, traceableconfigurationdomain, tcDetailService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tcDetailService = tcDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;

        this.tcLowerAuditGridContainer = this.enums.TC_LOWER_AUDIT_GRID_CONTAINER;
        this.tcLowerAuditGridGenericName = this.enums.TC_LOWER_AUDIT_GRID_GENERIC_NAME;

        this.tcLowerLevelGridContainer = this.enums.TC_LOWER_LEVEL_GRID_CONTAINER;
        this.tcLowerLevelConfigGenericName = this.enums.TC_LOWER_LEVEL_GRID_GENERIC_NAME;

        var self = this;
        this.snUpperLevel = {};
        this.tcLowerLevelList = [];
        this.upperLevelComments = "";
        this.lowerLevelComments = "";
        this.tcdomain = traceableconfigurationdomain;
        this.snSetupObj = {}
        this.snPwadmin = {}
        this.getPwadmin();
        this.opStepSub = true;
        this.tiOnly = false;
        this.tiMissing = false;
        this.partNumFilter = '';

        this.allowShowConfirmRow = this.domain.snSetup.enableLowerQaConfirm === 'T';
        this.enableConfirmRow = this.domain.snPwadmin.allowLowerQaConfirm === 'T';
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcDetail tip:logout" );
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

        if ( this.tcdomain.isShopFloorTc ) {
            this.tcdomain.externalDomain = shopfloorexecutiondomain;
            if ( this.tcdomain.externalDomain ) {
                this.tcdomain.externalDomain.tab = 'TC';
            }
        } else {
            this.tcdomain.externalDomain = null;
        }

        this.applyMenuItemAccess();
        this.tcLowerLevelListCanEdit = this.userCanEditLower;
        $log.info( "tcLowerLevelListCanEdit: ", this.tcLowerLevelListCanEdit );

        this.tcLowerAuditList = [];

        this.tcLowerLevelList = [];
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.tcLowerLevelList,
            "paginate": false
        } );

        this.getTcLowerLevelList();
        this.initAttachmentBars();
        this.applyMenuItemAccess();
        this.getSnSetUp();
        //this.loadUpperLevelCommentAttachments( this.domain.tcSelectedRow );

        this.loadUpperLevelCommentAttachments( this.tcdomain.tcSelectedRow );
        this.filterChange();
        this.activate();
    }

    filterChange ( self ) {
        if ( !self ) {
            self = this;
        }

        let opFilter = null;
        let tiOnlyFilter = null;
        let tiMissingFilter = null;
        let partFilter = null;
        let comboFilter = null;

        if ( self.opStepSub ) {
            if ( self.tcdomain.externalDomain && self.tcdomain.externalDomain.currentOperationInfo && self.tcdomain.externalDomain.currentOperationInfo.woOperationStepRecord ) {
                let currentOp = self.tcdomain.externalDomain.currentOperationInfo.woOperationStepRecord;
                opFilter = [
                    [ "operationCode", "=", null ],
                    "or",
                    [
                        [ "operationCode", "=", currentOp.operationCode ],
                        [ "stepOrder", "=", currentOp.stepOrder ],
                        [ "stepOrderSub", "=", currentOp.stepOrderSub ]
                    ]
                    
                ];
            }
        }
        if ( self.tiOnly ) {
            tiOnlyFilter = [
                [ "traceByDateCode", "T" ],
                "or",
                [ "traceByHeatCode", "T" ],
                "or",
                [ "traceByLotCode", "T" ],
                "or",
                [ "traceByReceiverNumber", "T" ],
                "or",
                [ "traceBySerialNumber", "T" ],
                "or",
                [ "traceByShelfLife", "T" ],
                "or",
                [ "traceByTraceCode", "T" ],
                "or",
                [ "traceByUid", "T" ],
                "or",
                [ "traceByWorkOrder", "T" ]
            ];
        }
        if ( self.tiMissing ) {
            tiMissingFilter = [
                [ [ "traceByDateCode", "T" ], [ "dateCode", "" ] ],
                "or",
                [ [ "traceByHeatCode", "T" ], [ "heatCode", "" ] ],
                "or",
                [ [ "traceByLotCode", "T" ], [ "lotCode", "" ] ],
                "or",
                [ [ "traceByReceiverNumber", "T" ], [ "receiverNumber", "" ] ],
                "or",
                [ [ "traceBySerialNumber", "T" ], [ "llSerialNumber", "" ] ],
                "or",
                [ [ "traceByTraceCode", "T" ], [ "traceCode", "" ] ],
                "or",
                [ [ "traceByUid", "T" ], [ "storedUid", "" ] ],
                "or",
                [ [ "traceByWorkOrder", "T" ], [ "workOrder", "" ] ]
            ];
        }
        if ( self.partNumFilter ) {
            partFilter = [ "llPartNumber", self.partNumFilter ];
        }

        if ( opFilter || tiOnlyFilter || tiMissingFilter || partFilter ) {
            comboFilter = [];
            if ( opFilter ) {
                comboFilter.push( opFilter );
            }
            if ( tiOnlyFilter ) {
                comboFilter.push( tiOnlyFilter );
            }
            if ( tiMissingFilter ) {
                comboFilter.push( tiMissingFilter );
            }
            if ( partFilter ) {
                comboFilter.push( partFilter );
            }
        }
        
        let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
        if ( dataGrid ) {
            dataGrid.filter( comboFilter );
        }
    }

    initAttachmentBars () {
        this.upperLevelTextArea = {
            "id":            "upperLevelTextArea",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "upperLevelComments",
            "ngChangeEvent": "updateUpperLevelCommentsText"
        };

        this.lowerLevelTextArea = {
            "id":            "lowerLevelTextArea",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "lowerLevelComments",
            "ngChangeEvent": "updateLowerLevelCommentsText"
        };

        this.upperLevelAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.lowerLevelAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.upperLevelAttachSettings );
        this.setupAttachBars( this.lowerLevelAttachSettings );
    }

    applyMenuItemAccess () {
        if ( !this.userData.menuAccessMap.SNfrmSnConfiguration20 ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_TC_CONFIGURATION;
            this.$state.go( 'error', { "data": this.warningMessage } );
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration20.accessType == "E" ) {
            this.isScreenViewOnly = false;
            this.userCanEditLower = true;
        } else if ( this.userData.menuAccessMap.SNfrmSnConfiguration20.accessType == "V" ) {
            this.isScreenViewOnly = true;
            this.userCanEditLower = false;
        }
    }

    getLowerAuditGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, false, this.tcdomain );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };
        return gridConfig;
    }

    getLowerLevelGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, this.userCanEditLower, this.tcdomain );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.tcLowerLevelListCanEdit
        };
        var self = this;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );

            if ( self.tcLowerLevelList.length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.currentLowerRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && ( lastSelectedRow == null || angular.equals( lastSelectedRow, {} ) ) ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.lowerRowData = e.component.getSelectedRowsData( 0 )[0];
                    if ( self.lowerRowData ) {
                        self.currentLowerRecord = self.lowerRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.lowerGridResults = self.mapSource.store()._array;

                if ( filter || sortOptions ) {
                    self.mapSource.load()
                        .done( function ( items ) {
                            self.lowerGridResults = items;
                            if ( self.firstLoad ) {
                                self.currentLowerIndex = 0;
                                self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        } );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( e.selectedRowsData.length > 0 ) {
                let row = this.getSelectedRow();
                if ( row ) {
                    this.loadLowerLevelCommentAttachments( row );
                    this.showConfirmRow = this.allowShowConfirmRow && row.qaConfirmed === 'T';
                    this.showUnconfirmRow = this.allowShowConfirmRow && row.qaConfirmed !== 'T';
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'llSerialNumber' ) {
                    e.editorOptions.dataSource = e.row.data.serialNumList;
                    if ( !e.row.data.serialNumList || e.row.data.serialNumList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox"; // from "dxSelectBox"
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'lotCode' ) {
                    e.editorOptions.dataSource = e.row.data.lotCodeList;
                    if ( !e.row.data.lotCodeList || e.row.data.lotCodeList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox";
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'dateCode' ) {
                    e.editorOptions.dataSource = e.row.data.dateCodeList;
                    if ( !e.row.data.dateCodeList || e.row.data.dateCodeList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox";
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
                if ( e.dataField == 'heatCode' ) {
                    e.editorOptions.dataSource = e.row.data.heatCodeList;
                    if ( !e.row.data.heatCodeList || e.row.data.heatCodeList.length == 0 ) {
                        e.editorOptions.fieldEditEnabled = true;
                        e.editorName = "dxTextBox";
                    } else {
                        e.editorOptions.fieldEditEnabled = false;
                    }
                }
            }
        };
        gridConfig.onEditorPrepared = ( e ) => {
            if ( e.parentType === 'dataRow' ) {
                if ( e.dataField == 'softwareCscName' ) {
                    let fld = e.editorElement[e.editorElement.data().dxComponents[0]]( 'instance' );
                    if ( fld !== undefined ) {
                        fld.option( "disabled", !( e.row.data.softwareRequired == 'T' ) );
                    }
                }
                if ( e.dataField == 'softwareVersion' ) {
                    let fld = e.editorElement[e.editorElement.data().dxComponents[0]]( 'instance' );
                    if ( fld !== undefined ) {
                        fld.option( "disabled", !( e.row.data.softwareRequired == 'T' ) );
                    }
                }
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.llPartNumber ) {
                let params = {
                    "partNumber":   e.newData.llPartNumber,
                    "businessUnit": e.key.businessUnit
                };
                self.tcDetailService.getPartData( params ).then( data => {
                    let message = data.message;
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    } else {
                        let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
                        let i = dataGrid.getRowIndexByKey( e.key );
                        dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
                        dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
                    }
                } );
            }
        };
        gridConfig.onInitNewRow = ( e ) => {
            e.data = {
                "allowRevisionDifference": self.tcdomain.snSetup.defaultAllowRevDiffValue
            };
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcLowerLevelGridContainer, this.tcLowerLevelConfigGenericName, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
    }

    getTcLowerLevelList () {
        if ( this.tcdomain.tcSelectedRow ) {
            let params = {
                "ulsn":         this.tcdomain.tcSelectedRow.ulsn,
                "businessUnit": this.userData.businessUnit
            };
            var self = this;
            this.tcDetailService.getTraceableConfig( params ).then( data => {
                $log.info( "getTcLowerLevelList: ", data );
                let message = data.message;
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                } else {
                    self.tcLowerLevelList = data.lowerConfigurationList;
                    self.mapSource = new DevExpress.data.DataSource( {
                        "store":    self.tcLowerLevelList,
                        "paginate": false
                    } );
                    self.snUpperLevel = data.snUpperLevel;
                    if ( self.snUpperLevel.isConfigComplete == 'T' ) {
                        self.userCanEditLower = false;
                        self.tcLowerLevelListCanEdit = self.userCanEditLower;
                        this.domain.snUpperLevel = this.snUpperLevel;
                    }
                    self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari[0] );
                    // wait to apply filter so all is prepped before we do
                    this.$timeout( self.filterChange, 1000, true, self );
                }
            } );
        }
    }

    allowChangeNontraceFields () {
        return ( ( this.tcdomain.snPwadmin.allowChangeNontraceFields == 'T' ) && this.userCanEditLower );
    }

    getSelectedRow () {
        let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        return rows[0];
    }

    toggleView ( toggleFullView ) {
        if ( !toggleFullView ) {
            this.tcdomain.fullView = false;
            $( "#shopView" ).addClass( "btn-info" );
            $( "#fullView" ).removeClass( "btn-info" );
        } else {
            this.tcdomain.fullView = true;
            $( "#fullView" ).addClass( "btn-info" );
            $( "#shopView" ).removeClass( "btn-info" );
        }
    }

    loadUpperLevelCommentAttachments ( upperLevelData ) {
        if ( upperLevelData ) {
            this.upperLevelAttachSettings.attachmentGrp = upperLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         upperLevelData.ulConfigMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .then( data => {
                        this.upperLevelComments = data.text;
                    } );
            } else {
                this.upperLevelComments = '';
            }
        }
    }

    loadLowerLevelCommentAttachments ( lowerLevelData ) {
        if ( lowerLevelData ) {
            this.lowerLevelAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         lowerLevelData.llCustMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .then( data => {
                        this.lowerLevelComments = data.text;
                    } );
            } else {
                this.lowerLevelComments = '';
            }
        }
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                doLogout = false;
                break;
            case "tip:download":
                if ( this.lowerLevelAttachSettings.viewingDoc || this.upperLevelAttachSettings.viewingDoc ) {
                    this.lowerLevelAttachSettings.viewingDoc = false;
                    this.upperLevelAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getIndenturedList () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "ulsn":         this.tcdomain.tcSelectedRow.ulsn,
        };

        this.tcDetailService.getTcManageIndentureList( params )
            .then( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                } else {
                    this.tcdomain.manageIndenturedList = data;
                    if ( this.tcdomain.isShopFloorTc ) {
                        this.$state.go( "app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureconfig" );
                    }
                }
            } );
    }

    getSnSetUp(){
        this.tcDetailService.getSnSetup().then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#warningMessageTcDetail").modal('show')
            }
            else{
                this.snSetupObj = data.snSetup
            }
        })
    }



    deviceApproveClick(){
        if(!this.snSetupObj.deviceApprSkillLevel || this.userData.empSkillLevel.includes(this.snSetupObj.deviceApprSkillLevel)){
            this.promptForPasswordValidation();
        }
        else{
            this.warningMessage = this.vari[0].SKILL_LEVEL_REQUIRED_TO_PERFORM_DEVICE_APPROVAL.replace("%1%", this.snSetupObj.deviceApprSkillLevel);
            angular.element("#warningMessageTcDetail").modal('show')
        }
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSnPwAdmin( params )
            .then( data => {
                $log.info( 'getSnPwAdmin: ', data.data );
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#warningMessageTcDetail" ).modal( "show" );
                } else {
                    this.snPwadmin = data.data.snPwadmin;
                    this.traceableconfigurationdomain.snPwadmin = this.snPwadmin;
                }
            } );
    } 

    promptForPasswordValidation(){
        if(this.snPwadmin.forcePwOnDeviceAppr == "T"){
            angular.element( "#forcePasswordModal" ).modal( "show" );
        }
        else{
            this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval' );
        }
    }

    validateUserPassword(){
        if (this.password && this.password.trim() != '' ) {
            let params = {
                "loginId":  this.userData.loginId,
                "password": this.password
            };
            this.dataService.supervisorAuthenticate( params ).then( data => {
                if ( data.data.message){
                    if(data.data.message == "INVALID_LOGIN_PASS" ) {
                        this.warningMessage = this.vari[0].INVALID_LOGINID_PASSWORD_COMBINATION_FOR_DEVICE_APPR;
                    } else if ( data.data.message == "CONTACT_SYSTEM_ADMIN" ) {
                        this.warningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    } else if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                    }
                    angular.element( "#warningMessageTcDetail" ).modal( "show" );
                }
                else {
                    angular.element( "#forcePasswordModal" ).modal( "hide" );
                    this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval' );
                }
            } );
        } else {
            this.warningMessage = this.vari[0].INVALID_LOGIN_PASS;
            angular.element( "#warningMessageTcDetail" ).modal( "show" );
        }
    }

    clickAddLower () {
        $log.info( "clickAddLower" );
    }

    clickDeleteLower () {
        $log.info( "clickDeleteLower" );
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        dataGrid.selectRows( this.currentLowerRecord, false );
    }

    lowerLevelAudit () {
        // get selected rows
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        // error if none selected
        if ( !rows || rows.length == 0 ) {
            this.warningMessage = this.vari[0].AT_LEAST_ONE_ROW;
            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            return;
        }
        //
        this.tcLowerAuditGridConfig = this.getLowerAuditGridConfig( this.vari[0] );
        // get data from server
        let row = rows[0];
        let params = {};
        params.businessUnit = row.businessUnit;
        params.ulsn = row.llUlsn;
        params.partNumber = row.llPartNumber;
        var self = this;
        this.tcDetailService.getTcLowerAudit( params ).then ( data => {
            $log.info( "getTcLowerAudit: ", data );
            let message = data.message;
            if ( message ) {
                self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            } else {
                self.tcLowerAuditList = data.lowerConfigurationList;
                angular.element( '#lowerAuditModal' ).modal( 'show' );
            }
        } );
    }

    confirmRow() {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        this.validateRows(rows).then(() => {
            let today = new Date();
            let date = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`
            for(let row of rows) {
                row.qaConfirmed = 'T';
                row.whoQaConfirmed = this.userData.loginId;
                row.dateQaConfirmed = date;
            }
            this.updateRows(rows);
            this.showUnconfirmRow = this.allowShowConfirmRow;
            this.showConfirmRow = false;
        }, () => {
        });
    }

    unconfirmRow() {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        for(let row of rows) {
            row.qaConfirmed = 'F';
            row.whoQaConfirmed = null;
            row.dateQaConfirmed = null;
        }
        this.updateRows(rows);
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
    }

    updateRows(rows) {
        let lowerConfiguration = {}
        for(let row of rows) {
            let rowCopy = {
                llSerialNumber: row.llSerialNumber,
                lotCode: row.lotCode,
                heatCode: row.heatCode,
                llQuantity: row.llQuantity,
                llPartNumber: row.llPartNumber,
                partDesc: row.partDesc,
                llRefDesignator: row.llRefDesignator,
                llDesignRevision: row.llDesignRevision,
                llCustMtsn: row.llCustMtsn,
                attachmentGrp: row.attachmentGrp,
                llOrder: row.llOrder,
                traceBySerialNumber: row.traceBySerialNumber,
                traceByLotCode: row.traceByLotCode,
                traceByHeatCode: row.traceByHeatCode,
                llUlsn: row.llUlsn,
                llsn: row.llsn,
                ulRev: row.ulRev,
                llcustText: row.llcustText,
                isTextRevised: row.isTextRevised ? row.isTextRevised : false,
                llComponentBomConfigId: row.llComponentBomConfigId,
                isDeleted: false,
                isModified: true,
                isInserted: false,
                totalQuantity: row.totalQuantity,
                validateLotCode: row.validateLotCode,
                qaConfirmed: row.qaConfirmed,
                whoQaConfirmed: row.whoQaConfirmed,
                dateQaConfirmed: row.dateQaConfirmed
            }
            lowerConfiguration.push(rowCopy);
        }
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            ulsn: this.snUpperLevel.ulsn,
            ulRev: this.snUpperLevel.ulRev,
            lowerConfigurationList: lowerConfiguration
        }
        this.tcDetailService.updateTcLowerLevel(params).then(data => {
            if(data.success === 'T') {
                this.snUpperLevel.ulRev = data.ulRev;
            }
        });
    }

    validateRows(rows) {
        let deferred = this.$q.defer();
        deferred.resolve([]); // Change this later;
        return deferred.promise;
    }
}

export default TcDetailController;
