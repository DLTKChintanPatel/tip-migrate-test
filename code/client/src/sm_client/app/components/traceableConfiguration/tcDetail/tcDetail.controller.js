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
        this.stateParams = $stateParams;
        this.tcDetailService = tcDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;

        this.UlCompleteDefer = [];

        this.tcLowerAuditGridContainer = this.enums.TC_LOWER_AUDIT_GRID_CONTAINER;
        this.tcLowerAuditGridGenericName = this.enums.TC_LOWER_AUDIT_GRID_GENERIC_NAME;

        this.tcLowerLevelGridContainer = this.enums.TC_LOWER_LEVEL_GRID_CONTAINER;
        this.tcLowerLevelConfigGenericName = this.enums.TC_LOWER_LEVEL_GRID_GENERIC_NAME;

        var self = this;
        this.snUpperLevel = {};
        this.tcLowerLevelList = [];
        this.tcModifiedLowerLevelList = [];
        this.tcOldLowerLevelList = [];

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
        if ( !this.domain.snSetup ) {
            //If user is comming from IP result screen
            this.domain.snSetup = this.stateParams.snSetup ? this.stateParams.snSetup : null;
        }
        if ( !this.domain.snPwadmin ) {
            //If user is comming from IP result screen
            this.domain.snPwadmin = this.stateParams.snPwadmin ? this.stateParams.snPwadmin : null;
        }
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
                    this.enableConfirmRow = this.domain.snPwadmin.allowLowerQaConfirm === 'T';
                    this.showConfirmRow = this.allowShowConfirmRow && row.qaConfirmed !== 'T';
                    this.showUnconfirmRow = this.allowShowConfirmRow && row.qaConfirmed === 'T';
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
                        if(data.itemMaster) {
                        dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
                        dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
                    }
                        this.removeRowConfirm(e.key);
                    }
                } );
            } else {
                this.removeRowConfirm(e.key);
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

    removeRowConfirm(key) {
        let dataGrid = getGridInstance(this.tcLowerLevelGridContainer);
        let i = dataGrid.getRowIndexByKey(key);
        dataGrid.cellValue(i, "qaConfirmed", 'F');
        dataGrid.cellValue(i, "whoQaConfirmed", null);
        dataGrid.cellValue(i, "dateQaConfirmed", null);
        this.updateModifiedRow(this.convertRow(dataGrid.getVisibleRows()[i], false, true, false));                      
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;        
    }

    getTcDetailData(params) {
        var self = this;
        return this.tcDetailService.getTraceableConfig( params )
        .then( data => self.tcShowData(data));
    }

    getTcLowerLevelList () {
        if ( this.stateParams && this.stateParams.serialNum && this.stateParams.partNumber ) {
            let params = {
                "serialNumber": this.stateParams.serialNum,
                "partNumber":   this.stateParams.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.getTcDetailData( params ).then( message => {
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                }
            });
        }
        else if ( this.tcdomain.tcSelectedRow ) {
            let params = {
                "ulsn":         this.tcdomain.tcSelectedRow.ulsn,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.getTcDetailData(params).then(message => {
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                }
            });
        }
    }

    getDrillDownData () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();

        if ( rows && rows.length > 0 ) {
            let row = rows[0];
            
            let params = {
                "serialNumber": row.llSerialNumber,
                "partNumber": row.llPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.getTcDetailData(params).then(message => {
                if(message) {
                    self.warningMessage = self.vari[0]["LL_CONFIGURATION_NOT_FOUND"];
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                } else {
                    self.tcdomain.partNumberList.push(row.llPartNumber);
                    self.tcdomain.partList.push({ partNo: self.snUpperLevel.ulPartNumber, ulsn: self.snUpperLevel.ulsn });
                }
            });
        }
    }

    getDrillUpData(){
        if ( this.snUpperLevel ) {
            let params = {
                "serialNumber": this.snUpperLevel.ulSerialNumber,
                "partNumber": this.snUpperLevel.ulPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.tcDetailService.getDrillUpTraceableConfig( params )
            .then( data =>  self.tcShowData(data))
            .then(message => {
                if(message) {
                    self.warningMessage = self.vari[0]["UL_CONFIGURATION_NOT_FOUND"];
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                } else {
                    self.tcdomain.partList.splice(self.tcdomain.partList.length - 1, 1);
                }
            });
        }
    }

    onGetPart(item) {
        if ( item ) {
            let index = this.tcdomain.partList.findIndex(d=> d == item);
            if(this.tcdomain.partList.length - 1 != index) {
                let params = {
                    "ulsn":         item.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                this.getTcDetailData(params).then(message => {
                    if(message) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    } else {
                        self.tcdomain.partList.splice(index + 1, self.tcdomain.partList.length - index - 1);
                    }
                });
            }
        }
    }

    tcShowData(data) {
        let self = this;
        $log.info( "getTcLowerLevelList: ", data );
        if ( data.message ) {
            return data.message;
        } else {
            self.currentLowerRecord = null;
            let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            dataGrid.clearSelection();
                    self.tcLowerLevelList = data.lowerConfigurationList;
            self.tcOldLowerLevelList = self.tcLowerLevelList.slice(0);
            self.tcModifiedLowerLevelList = [];
            for(let row of self.tcLowerLevelList) {
                self.tcModifiedLowerLevelList.push(self.convertRow(row, false, false, false));
            }
            if(self.tcLowerLevelList.length >  0) {
                self.enableConfirmRow = self.domain.snPwadmin.allowLowerQaConfirm === 'T';
            } else {
                self.enableConfirmRow = false;
                self.showConfirmRow = self.allowShowConfirmRow;
                self.showUnconfirmRow = false;
            }
                    self.mapSource = new DevExpress.data.DataSource( {
                        "store":    self.tcLowerLevelList,
                        "paginate": false
                    } );
                    self.snUpperLevel = data.snUpperLevel;
                    if ( self.snUpperLevel.isConfigComplete == 'T' ) {
                        self.userCanEditLower = false;
                        this.configurationComplete = true;
                        self.isScreenViewOnly = true;
                        self.tcLowerLevelListCanEdit = self.userCanEditLower;
                self.domain.snUpperLevel = self.snUpperLevel;
                    }
                    self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari[0] );
                    
                    // wait to apply filter so all is prepped before we do
            self.$timeout( self.filterChange, 1000, true, self );

            return "";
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

    selectMassDataEntry() {
        if(this.tcdomain.isShopFloorTc) {
            this.$state.go( "app.shopfloorexecution.sfetraceableconfiguration.sfetcmassdataentry" );
        }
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

    apply() {
        this.updateRows();
    }

    cancel() {
        this.getTcLowerLevelList();
    }

    confirmRow() {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        this.validateRows(rows).then(() => {
            let today = new Date();
            let date = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`
            for(let row of rows) {
                row.qaConfirmed = 'T';
                row.whoQaConfirmed = this.userData.loginId;
                row.dateQaConfirmed = date;
                this.updateModifiedRow(this.convertRow(row, false, true, false));
            }
            this.showUnconfirmRow = this.allowShowConfirmRow;
            this.showConfirmRow = false;
        }, () => {
        });
    }

    unconfirmRow() {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        for(let row of rows) {
            if (row.qaConfirmed === 'T') {
            row.qaConfirmed = 'F';
            row.whoQaConfirmed = null;
            row.dateQaConfirmed = null;
                this.updateModifiedRow(this.convertRow(row, false, true, false));
        }
        }
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
    }

    updateModifiedRow(row) {
        for(let i = 0; i < this.tcModifiedLowerLevelList.length; i++) {
            let existingRow = this.tcModifiedLowerLevelList[i];
            if(row.businessUnit == existingRow.businessUnit && row.llsn == existingRow.llsn) {
                this.tcModifiedLowerLevelList.splice(i, 1, row);
                return;
            }
        }
        if(row.isModified) {
            row.isModified = false;
            row.isInserted = true;
        }
        this.tcModifiedLowerLevelList.push(row);
    }

    cloneFields(ourObject, fields) {
        if(ourObject === null || typeof ourObject !== 'object') {
            return ourObject;
        }
        let copy = {};
        for(let field of fields) {
            if(ourObject[field] !== undefined) {
                copy[field] = ourObject[field];
            } else {
                copy[field] = null;
            }
        }
        return copy;
    }

    convertRow(row, isDeleted, isModified, isInserted) {
        let fields = [
            'llUlsn',
            'llSerialNumber',
            'llPartNumber',
            'llCustCode',
            'llsn',
            'llPartRevision',
            'ulRev',
            'risn',
            'llCustMtsn',
            'llRefDesignator',
            'businessUnit',
            'llOrder',
            'attachmentGrp',
            'lotCode',
            'dateCode',
            'receiverNumber',
            'traceBySerialNumber',
            'traceByLotCode',
            'traceByDateCode',
            'traceByReceiverNumber',
            'heatCode',
            'traceCode',
            'traceByHeatCode',
            'traceByTraceCode',
            'uidConfirmed',
            'dateConfirmed',
            'whoConfirmed',
            'storedUid',
            'llQuantity',
            'llQtyType',
            'llComponentFindNumber',
            'llComponentLnNumber',
            'llComponentType',
            'llMakeBuy',
            'llEffectStartDate',
            'llEffectEndDate',
            'llComponentRelease',
            'llComponentReleaseDate',
            'llComponentBomConfigId',
            'traceByUid',
            'rawUid',
            'concatenatedUid',
            'traceByWorkOrder',
            'workOrder',
            'llDesignRevision',
            'allowRevDifference',
            'traceByShelfLife',
            'lifeCycleDuration',
            'timeControlledItem',
            'softwareRequired',
            'itemType',
            'softwareType',
            'softwareCscName',
            'softwareVersion',
            'removedLlSerialNumber',
            'buildComment',
            'lineReplaceableUnit',
            'componentId',
            'componentRev',
            'qaConfirmed',
            'dateQaConfirmed',
            'whoQaConfirmed',
            'drawingRev',
            'drawingNumber',
            'supplier',
            'faiNumber',
            'customerReportable',
            'llPartPlanner',
            'phantomNextAssembly',
            'ecpNumber',
            'partDesc',
            'llcustText',
            'totalQuantity'
        ];
        let rowCopy = this.cloneFields(row, fields);
        rowCopy.isDeleted = isDeleted;
        rowCopy.isModified = isModified;
        rowCopy.isInserted = isInserted;
        rowCopy.validateLotCode = false;
        rowCopy.isTextRevised = false;
        return rowCopy;
    }

    updateRows() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            ulsn: this.snUpperLevel.ulsn,
            ulRev: this.snUpperLevel.ulRev,
            lowerConfigurationList: this.tcModifiedLowerLevelList
        }
        this.tcDetailService.updateTcLowerLevel(params).then(data => {
            if(data.success === 'T') {
                this.getTcLowerLevelList();
            }
        });
    }

    validateRows(rows) {
        let deferred = this.$q.defer();
        deferred.resolve([]); // Change this later;
        return deferred.promise;
    }

    completeTc(){
        var self = this;
        if(this.configurationComplete != true){
            this.completeValadations().then(e => {
                console.log(self.snUpperLevel)
                var params = {
                    "snUpperLevel": self.snUpperLevel,
                    "businessUnit": self.userData.businessUnit
                };
                self.tcDetailService.completeTraceableConfigureation(params).then(data => {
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
                            self.configurationComplete = true;
                            self.tcLowerLevelListCanEdit = self.userCanEditLower;
                            self.domain.snUpperLevel = self.snUpperLevel;
                        }
                        self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari[0] );
                        self.isScreenViewOnly = true;
                        // wait to apply filter so all is prepped before we do
                        self.$timeout( self.filterChange, 1000, true, self );
                    }
                }) 
             },reason => {
                self.warningMessage = reason;
             });  
        }      
    }

    completeValadations(){
        var self = this;
        return new Promise((resolve,reject) => {
            self.ulValInvokeTrace(self).then(a => {
                self.ulValQaCOnfirmation(self).then(b => {
                    self.ulValRevDiffernce(self).then(c => {
                        self.ulValSoftwareReq(self).then(d => {
                            self.ulValLlConfigsComp(self).then(e => {
                               resolve(true); 
                            },reason => {
                                reject(reason);
                            })
                        },reason => {
                            reject(reason);
                        })
                    },reason => {
                        reject(reason);
                    })
                },reason => {
                    reject(reason);
                })
            },reason => {
                reject(reason);
            })
        });
        
    }

    ulValInvokeTrace(self){
        //Invoke Traceability Control in Configuration Management
       return new Promise((resolve,reject) => {
            if(self.tcdomain.snSetup.invokeTraceControl == "M" || self.tcdomain.snSetup.invokeTraceControl == "P"){
                var traceByList = [];
                self.tcLowerLevelList.forEach(function(element){
                    if(element.traceBySerialNumber == "T" && element.llSerialNumber == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SERIAL_NUMBER;
                        traceByList.push(traceby);
                    }
                    if(element.traceByLotCode == "T" && element.lotCode == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_LOT_CODE;
                        traceByList.push(traceby);
                    }
                    if(element.traceByDateCode == "T" && element.dateCode == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_DATE_CODE;
                        traceByList.push(traceby);
                    }
                    if(element.traceByReceiverNumber == "T" && element.receiverNumber == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_RECEIVER_NUMBER;
                        traceByList.push(traceby);
                    }
                    if(element.traceByHeatCode == "T" && element.heatCode == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_HEAT_CODE;
                        traceByList.push(traceby);
                    }
                    if(element.traceByTraceCode == "T" && element.traceCode == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_TRACE_CODE;
                        traceByList.push(traceby);
                    }
                    if(element.traceByWorkOrder == "T" && element.workOrder == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_WORK_ORDER;
                        traceByList.push(traceby);
                    }
                    // if(self.snSetup.ignoreTraceByUid == "F" && element.traceByUid == "T" && element. == null){
                    //     let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_UID;
                    //     traceByList.push(traceby);
                    // }
                    if(element.traceByShelfLife == "T" && element.lifeCycleDuration == null){
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SHELF_LIFE;
                        traceByList.push(traceby);
                    }
                });

                if(traceByList.length > 0){

                    self.warningMessage = self.vari[0].TC_REQUIRED_ASSOCIATED_FIELD;
                    self.warningMessage = self.warningMessage.replace("%1%", traceByList);

                    if(self.tcdomain.snSetup.invokeTraceControl == "M"){
                        self.modalYesEvent = self.llInvokeTraceContinue;
                        self.modalNoEvent = self.llInvokeTraceCancel;
                        angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                        //defer continue message click
                        self.UlCompleteDefer.llInvokeTraceDefer = $.Deferred();
                        self.UlCompleteDefer.llInvokeTraceDefer.done(e => {
                            resolve(true);
                        });
                        
                    }else{
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        reject(self.warningMessage);
                    }
                }
                else{
                    resolve(true);
                }
            }
            else{
                resolve(true);
            }
        });
        
    }

    ulValQaCOnfirmation(self){
        //Enable Lower Level QA Confirmation 
        return new Promise(function(resolve,reject){
            var lowerQaConfList = [];
            if(self.tcdomain.snSetup.enableLowerQaConfirm == "T"){
                self.tcLowerLevelList.forEach(function(element){
                    if(element.qaConfirmed == "F"){
                        lowerQaConfList.push(element.llPartNumber);
                    }
                });
                if(lowerQaConfList.length > 0){
                    self.warningMessage = self.vari[0].QA_NOT_CONFIRMED;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    reject(self.warningMessage);
                }else{
                    resolve(true);
                }
            }else{
                resolve(true);
            }
        });
    }

    ulValRevDiffernce(self){
        //Allow Revision Difference
        return new Promise(function(resolve,reject){
            if(self.tcdomain.snSetup.activateRevDiffCheck == "T"){
                let elementList = [];
                self.tcLowerLevelList.forEach(function(element){
                    if(element.allowRevDifference == "F"){
                        if(element.llDesignRevision != element.llPartRevision){
                            elementList.push(element.llPartNumber);
                        }
                    }
                }); 
                if(elementList.length > 0){
                    self.warningMessage = self.vari[0].DESIGN_AND_BUILD_REV_MISMATCH;
                    self.warningMessage = self.warningMessage.replace("%1%", elementList);
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    reject(self.warningMessage);
                }else{
                    resolve(true);
                }
            }else{
                resolve(true);
            }
        });
    }

    ulValLlConfigsComp(self){
        //All lower level configurations are complete
        return new Promise(function(resolve,reject){
            if(self.tcdomain.snSetup.validateLowerLevelComplete == "M" || self.tcdomain.snSetup.validateLowerLevelComplete == "P"){
                let params = {
                    "ulsn": self.snUpperLevel.ulsn,
                    "businessUnit": self.userData.businessUnit,
                }
                self.tcDetailService.tcUlCompletionValidation(params).then(data => {
                    if(data.lowerLevelCompleted == true){
                        resolve(true);
                    }else{
                        if(self.tcdomain.snSetup.validateLowerLevelComplete == "M"){
                            self.warningMessage = self.vari[0].ONE_OR_MORE_LL_TC_IS_NOT_COMPLETED;
                            self.warningMessage = self.warningMessage.replace("%1%", data.records)
                            self.modalYesEvent = self.llCompleteContinue;
                            self.modalNoEvent = self.llCompleteCancel;
                            angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                            //defer continue message click
                            self.UlCompleteDefer.llCompleteDefer = $.Deferred();
                            self.UlCompleteDefer.llCompleteDefer.done(e => {
                                resolve(true);
                            });
                        }else{
                            self.warningMessage = self.vari[0].TC_LL_TC_NOT_COMPLETED;
                            self.warningMessage = self.warningMessage.replace("%1%", data.records)
                            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                            reject(self.warningMessage);
                        }
                    }
                });
            }
            else{
                resolve(true);
            }
        });
    }

    ulValSoftwareReq(self){
        //softwareReqired
        return new Promise(function(resolve,reject){
            var softwareList = [];
            self.tcLowerLevelList.forEach(function(element){
                if(element.softwareRequired == "T" && element.softwareCscName == null && element.softwareVersion == null){
                    softwareList.push(element.llPartNumber);
                }
            });
            if(softwareList.length > 0){
                self.modalYesEvent = self.llSoftwareReqContinue;
                self.modalNoEvent = self.llSoftwareReqCancel;
                angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                //defer continue message click
                self.UlCompleteDefer.llSoftwareReqDefer = $.Deferred();
                self.UlCompleteDefer.llSoftwareReqDefer.done(e => {
                    resolve(true);
                });
            }else{
                resolve(true);
            }
        });
    }

    llCompleteContinue(){
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llCompleteDefer.resolve(true);
    }
    llCompleteCancel(){
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }
    llInvokeTraceContinue(){
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llInvokeTraceDefer.resolve(true);
    }
    llInvokeTraceCancel(){
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }
    llSoftwareReqContinue(){
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llSoftwareReqDefer.resolve(true);
    }
    llSoftwareReqCancel(){
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }

    modelContinue(){
        this.modalYesEvent();
        this.modalYesEvent = null;
    }

    modelCancel(){
        this.modalNoEvent();
        this.modalNoEvent = null;
    }
}

export default TcDetailController;
