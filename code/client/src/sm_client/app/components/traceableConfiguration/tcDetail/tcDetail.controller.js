'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridClearFilter, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsDataAll, gridSaveEditData } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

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

        this.tcUpperLevelAuditGridContainer = this.enums.TC_UPPER_LEVEL_GRID_CONTAINER;
        this.tcUpperLevelAuditGridGenericName = this.enums.TC_UPPER_LEVEL_GRID_GENERIC_NAME;
        this.tcUpperLevelAuditList = [];

        this.continueWithoutSaving = true;
        
        var self = this;
        this.snUpperLevelFilter = {
            "ulLotCode":        null,
            "ulSerialNumber":   null,
            "ulHeatCode":       null,
            "ulDateCode":       null,
            "workOrder":        null,
            "ulReceiverNumber": null,
            "ulTraceCode":      null
        };
        this.oldSnUpperLevelFilter = {
            "ulLotCode":        null,
            "ulSerialNumber":   null,
            "ulHeatCode":       null,
            "ulDateCode":       null,
            "workOrder":        null,
            "ulReceiverNumber": null,
            "ulTraceCode":      null
        };
        this.snLowerLevelEntry = {};
        this.otherFilter = {
            "opStepSub": true
        };
        this.snUpperLevel = {};
        this.tcLowerLevelList = [];
        this.tcModifiedLowerLevelList = [];
        this.tcOldLowerLevelList = [];
 
        this.isUpperLevelCommentsChange = false;

        this.upperLevelComments = "";
        this.lowerLevelComments = "";
        this.tcdomain = traceableconfigurationdomain;
        this.snSetupObj = {};
        this.snPwadmin = {};
        this.getPwadmin();
        this.opStepSub = true;
        this.massDataEntry = false;
        this.tiOnly = false;
        this.tiMissing = false;
        this.partNumFilter = '';
        this.partNumberMRUValues = this.dataService.getMRUList( "partNumberMRU" );

        //      this.tcdomain.externalDomain.currentOperationInfo.operation.limitConfigAccess = 'T';
        //      this.domain.snPwadmin.allowLimitOpcodeConfigs = 'T';

        if ( this.tcdomain.externalDomain.currentOperationInfo.operation.limitConfigAccess == 'F' || ( ( this.tcdomain.externalDomain.currentOperationInfo.operation.limitConfigAccess == 'T' ) && ( this.domain.snPwadmin.allowLimitOpcodeConfigs == 'T' ) ) ) {
            console.log( 'view a Traceable Configuration record' );
        } else {
            console.log( "user can't view a Traceable Configuration record" );
            this.warningMessage = "You can't view selected Traceable Configuration";
            this.$state.go( 'error', { "data": this.warningMessage } );
        }

        if ( !this.domain.snSetup ) {
            //If user is comming from IP result screen
            this.domain.snSetup = this.stateParams.snSetup ? this.stateParams.snSetup : null;
        }
        if ( !this.domain.snPwadmin ) {
            //If user is comming from IP result screen
            this.domain.snPwadmin = this.stateParams.snPwadmin ? this.stateParams.snPwadmin : null;
        }
        this.allowShowConfirmRow = ( this.domain.snSetup && this.domain.snSetup.enableLowerQaConfirm === 'T' );
        this.enableConfirmRow = ( this.domain.snPwadmin && this.domain.snPwadmin.allowLowerQaConfirm === 'T' );
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
        this.skipLowerLevelValidation = false;
        this.skipDupRowValidation = false;
        this.newData = {} ;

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
        this.gridCanEdit = this.userCanEditLower;
        $log.info( "gridCanEdit: ", this.gridCanEdit );

        this.tcLowerAuditList = [];
        this.defaultUiFields();
        this.tcLowerLevelList = [];
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.tcLowerLevelList,
            "paginate": false,
            "key":      "id"
        } );

        this.nextId = 0;
        this.getTcLowerLevelList();
        this.initAttachmentBars();
        this.applyMenuItemAccess();
        this.getSnSetUp();
        //this.loadUpperLevelCommentAttachments( this.domain.tcSelectedRow );

        this.loadUpperLevelCommentAttachments( this.tcdomain.tcSelectedRow );
        this.filterChange();
        this.activate();
        this.fieldMap = new Map();
        this.fieldMap.set( "LOT_CODE", "lotCode" );
        this.fieldMap.set( "DATE_CODE", "dateCode" );
        this.fieldMap.set( "HEAT_CODE", "heatCode" );
        this.fieldMap.set( "TRACE_CODE", "traceCode" );
        this.fieldMap.set( "REC_NUM", "receiverNumber" );
        this.fieldMap.set( "WO", "workOrder" );
        this.fieldMap.set( "PN", "llPartNumber" );

        this.upperLevelAuditComments = "";
        this.lowerLevelAuditComments = "";
        this.initAuditAttachmentBars();
      
    }


initAuditAttachmentBars () {
        this.upperLevelAuditTextArea = {
            "id":            "upperLevelAuditTextArea",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "upperLevelAuditComments",
            "ngChangeEvent": "updateUpperLevelAuditCommentsText"
        };

        this.lowerLevelAuditTextArea = {
            "id":            "lowerLevelAuditTextArea",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "lowerLevelAuditComments",
            "ngChangeEvent": "updateLowerLevelAuditCommentsText"
        };

        this.upperLevelAuditAttachSettings = {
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
        this.lowerLevelAuditAttachSettings = {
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
        this.setupAttachBars( this.upperLevelAuditAttachSettings );
        this.setupAttachBars( this.lowerLevelAuditAttachSettings );
    }
    
    loadUpperLevelAuditCommentAttachments ( upperLevelData ) {
        if ( upperLevelData ) {
            this.upperLevelAuditAttachSettings.attachmentGrp = upperLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         upperLevelData.ulConfigMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .then( data => {
                        this.upperLevelAuditComments = data.text;
                    } );
            } else {
                this.upperLevelAuditComments = '';
            }
        }
    }

    loadLowerLevelAuditCommentAttachments ( lowerLevelData ) {
        if ( lowerLevelData ) {
            this.lowerLevelAuditAttachSettings.attachmentGrp = lowerLevelData.attachmentGrp;
            let upperLevelTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         lowerLevelData.llCustMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( upperLevelTextReqDto.mtsn != null && upperLevelTextReqDto.mtsn != 0 ) {
                this.tcDetailService.getMemoText( upperLevelTextReqDto )
                    .then( data => {
                        this.lowerLevelAuditComments = data.text;
                    } );
            } else {
                this.lowerLevelAuditComments = '';
            }
        }
    }
    

    allowChangeNontraceFields (configurationComplete) {
        
         /*
         when  "Allow non-traceability fields to be changed on a traceable configuration" is selected
         this.tcdomain.snPwadmin.allowChangeNontraceFields == 'T';
         then
       isAllowChangeNontraceFields = true;

        when  "Allow non-traceability fields to be changed on a traceable configuration" is not selected 
         this.tcdomain.snPwadmin.allowChangeNontraceFields == 'F';
         then
       isAllowChangeNontraceFields = false;
       */ 

        let isAllowChangeNontraceFields = true;
        if (this.tcdomain.snPwadmin.allowChangeNontraceFields == 'T') {
            isAllowChangeNontraceFields = true;
        }

        if (this.tcdomain.snPwadmin.allowChangeNontraceFields == 'F') {
            isAllowChangeNontraceFields = false;
        }

        console.log('allowChangeNontraceFields');
   return ((((typeof(configurationComplete) == "undefined") || (configurationComplete == false)) && isAllowChangeNontraceFields == true) ? false : true);
   }

    lockUlConfigCmnt (configurationComplete) {

         /*
         when  "Lock Upper Level Comments" is selected
         this.tcdomain.snSetup.lockUlConfigCmnt == 'T';
         then
        isLockUlConfigCmnt = true;
       
         when  "Lock Upper Level Comments" is not selected
         this.tcdomain.snSetup.lockUlConfigCmnt == 'F';
         then
        isLockUlConfigCmnt = false;
       */

        let isLockUlConfigCmnt = true;
        if (this.tcdomain.snSetup.lockUlConfgCmnt == 'T') {
            isLockUlConfigCmnt = true;
        }

        if (this.tcdomain.snSetup.lockUlConfgCmnt == 'F') {
            isLockUlConfigCmnt = false;
        }
        console.log('lockUlConfigCmnt');
   return ((((typeof(configurationComplete) == "undefined") || (configurationComplete == false)) && isLockUlConfigCmnt == false) ? false : true);
   }

    lockPartRev (configurationComplete) {
    
             /*
             when  "Lock Part Revision" is selected
             this.tcdomain.snSetup.lockPartRev == 'T';
             then
           isLockPartRev = true;
           
             when  "Lock Part Revision" is not selected
             this.tcdomain.snSetup.lockPartRev == 'F';
             then
           isLockPartRev = false;
           */
        let isLockPartRev = true;
        if (this.tcdomain.snSetup.lockPartRev == 'T') {
            isLockPartRev = true;
        }

        if (this.tcdomain.snSetup.lockPartRev == 'F') {
            isLockPartRev = false;
        }
    console.log('lockPartRev');
   return ((((typeof(configurationComplete) == "undefined") || (configurationComplete == false)) && isLockPartRev == false) ? false : true);
   }

    defaultUiFields () {
        let showTraceCodes = this.tcdomain.showTraceCodes;

        this.upperLevelFilterElements = [
            {
                "id":             1,
                "elementType":    "sectionHeader",
                "displayLabelID": "UPPER_LEVEL_FILTERS",
                "isVisible":      true,
            }, {
                "id":             2,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "ulLotCode",
            }, {
                "id":              3,
                "elementType":     "checkbox",
                "displayLabelID":  "CURRENT_OPERATION_STEP_ORDER_SUB_STEP_ORDER",
                "isVisible":       showTraceCodes,
                "isReadOnly":      !showTraceCodes,
                "dataSourceName":  "otherFilter",
                "bindValue":       "opStepSub",
                "changeEventName": "filterChange"
            }, {
                "id":             4,
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "ulSerialNumber",
            }, {
                "id":             5,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "ulHeatCode",
            }, {
                "id":             6,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "ulDateCode",
            }, {
                "id":             7,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "workOrder",
            }, {
                "id":             8,
                "elementType":    "input",
                "displayLabelID": "RECEIVER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "ulReceiverNumber",
            }, {
                "id":             9,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snUpperLevelFilter",
                "bindValue":      "ulTraceCode",
            }
        ];

        this.lowerLevelEntryElements = [
            {
                "id":             10,
                "elementType":    "sectionHeader",
                "displayLabelID": "LOWER_LEVEL_DATA_ENTRY",
                "isVisible":      true,
            }, {
                "id":               11,
                "elementType":      "button",
                "displayLabelID":   "DEFAULT_ALL_SELECTED",
                "isVisible":        true,
                "isDisabled":       false,
                "ngClickEventName": "defaultAllSelected"
            }, {
                "id":          12,
                "elementType": "filler",
                "isVisible":   true
            }, {
                "id":             13,
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "lotCode",
            }, {
                "id":             14,
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "heatCode",
            }, {
                "id":             15,
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "dateCode",
            }, {
                "id":             16,
                "elementType":    "input",
                "displayLabelID": "WORK_ORDER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "workOrder",
            }, {
                "id":             17,
                "elementType":    "input",
                "displayLabelID": "RECEIVER",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "receiverNumber",
            }, {
                "id":             18,
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      showTraceCodes,
                "isReadOnly":     !showTraceCodes,
                "dataSourceName": "snLowerLevelEntry",
                "bindValue":      "traceCode",
            }
        ];

        this.assignUILayoutDataSources( this.upperLevelFilterElements );
        this.assignUILayoutDataSources( this.lowerLevelEntryElements );
    }

    defaultAllSelected () {
        let rows = gridGetSelectedRowsDataAll( this.tcLowerLevelGridContainer );
        for ( let row of rows ) {
            if ( row.isConfigComplete !== 'T' ) {
                let changed = false;
                if ( this.snLowerLevelEntry.lotCode && this.snLowerLevelEntry.lotCode !== row.lotCode ) {
                    row.lotCode = this.snLowerLevelEntry.lotCode;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.heatCode && this.snLowerLevelEntry.heatCode !== row.heatCode ) {
                    row.heatCode = this.snLowerLevelEntry.heatCode;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.dateCode && this.snLowerLevelEntry.dateCode !== row.dateCode ) {
                    row.dateCode = this.snLowerLevelEntry.dateCode;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.workOrder && this.snLowerLevelEntry.workOrder !== row.workOrder ) {
                    row.workOrder = this.snLowerLevelEntry.workOrder;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.receiverNumber && this.snLowerLevelEntry.receiverNumber !== row.receiverNumber ) {
                    row.receiverNumber = this.snLowerLevelEntry.receiverNumber;
                    changed = true;
                }
                if ( this.snLowerLevelEntry.traceCode && this.snLowerLevelEntry.traceCode !== row.traceCode ) {
                    row.traceCode = this.snLowerLevelEntry.traceCode;
                    changed = true;
                }
                if ( changed ) {
                    row.qaConfirmed = 'F';
                    row.whoQaConfirmed = null;
                    row.dateQaConfirmed = null;
                    this.updateModifiedRow( this.convertRow( row, false, true, false ) );
                }
            }
        }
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
        if ( !self.massDataEntry ) {
            let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            if ( dataGrid ) {
                dataGrid.filter( comboFilter );
            }
        } else {
            if ( self.checkSnUpperLevelFilterChange() ) {
                self.updateOldSnUpperLevelFilter();
                self.getTcLowerLevelList().then( () => {
                    let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
                    if ( dataGrid ) {
                        dataGrid.filter( comboFilter );
                    }
                } );
            } else {
                let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
                if ( dataGrid ) {
                    dataGrid.filter( comboFilter );
                }
            }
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

    getLowerAuditGridConfig ( lang, activateMassDataEntry ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, false, this.tcdomain, activateMassDataEntry );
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
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( lang, this.gridCanEdit, this.tcdomain );
        gridConfig.columnAutoWidth = true;
        gridConfig.keyExpr = "id";
        gridConfig.editing = {
            "mode":          'row',
            'allowUpdating': 'vm.gridcanedit'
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
                this.currentLowerRecord = row;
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
            $log.info( 'onRowUpdating', e );
            if ( this.newData && this.newData.rowId && this.newData.data && angular.equals( this.newData.rowId, e.oldData.id ) && angular.equals( this.newData.data, e.newData ) ) {
                e.cancel = true;
            }
            // else {
            //     this.removeRowConfirm(e.key);
            // }
            else if ( !angular.equals( e.oldData, this.currentLowerRecord ) ) {
                if ( this.needValidations( e ) ) {
                    this.newData.data = angular.copy( e.newData );
                    this.newData.rowId = angular.copy( e.oldData.id );
                    this.rowUpdating( e );
                }
            }
            // if ( e.newData.llPartNumber ) {
            //     let params = {
            //         "partNumber":   e.newData.llPartNumber,
            //         "businessUnit": e.key.businessUnit
            //     };
            //     self.tcDetailService.getPartData( params ).then( data => {
            //         let message = data.message;
            //         if ( message ) {
            //             self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
            //             angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            //         } else {
            //             let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            //             let i = dataGrid.getRowIndexByKey( e.key );
            //             if(data.itemMaster) {
            //             dataGrid.cellValue( i, "partDesc", data.itemMaster.partDesc );
            //             dataGrid.cellValue( i, "partCriticality", data.itemMaster.partCriticalityCode );
            //         }
            //             this.removeRowConfirm(e.key);
            //         }
            //     } );
            // } else {
            //     this.removeRowConfirm(e.key);
            // }
        };
        gridConfig.onRowClick = ( e ) =>{
            $log.info( 'onRowClick', e );
            if ( e.component.hasEditData() ) {
                e.component.saveEditData().then( data =>{
                    e.component.editRow( e.rowIndex );
                } );
            } else {
                e.component.editRow( e.rowIndex );
            }
        };
        gridConfig.onRowUpdated = ( e ) => {
            if ( !this.skipDupRowValidation ) {
                let rowdata = {};
                getGridInstance( this.tcLowerLevelGridContainer ).byKey( e.key ).then( result => {
                    rowdata = result;
                } );
                if ( ( rowdata.llSerialNumber ) && ( rowdata.llSerialNumber.trim() ) ) { //JPC 8/2/16 ID#32909
                    this.checkDoubles( rowdata ).then( rtn =>{
                        this.checkDupCount( rtn, rowdata );
                    } );
                }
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

    removeRowConfirm ( key ) {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let i = dataGrid.getRowIndexByKey( key );
        dataGrid.cellValue( i, "qaConfirmed", 'F' );
        dataGrid.cellValue( i, "whoQaConfirmed", null );
        dataGrid.cellValue( i, "dateQaConfirmed", null );
        this.updateModifiedRow( this.convertRow( dataGrid.getVisibleRows()[i], false, true, false ) );
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
    }

    getTcDetailData ( params ) {
        var self = this;
        return this.tcDetailService.getTraceableConfig( params ).then( data => self.tcShowData( data ) );
    }

    getTcLowerLevelList () {
        if ( !this.massDataEntry ) {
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
                } );
            } else if ( this.tcdomain.tcSelectedRow ) {
                let params = {
                    "ulsn":         this.tcdomain.tcSelectedRow.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    }
                } );
            }
        } else {
            return this.getTcLowerLevelListForMassDataEntry();
        }
    }

    getTcLowerLevelListForMassDataEntry () {
        let deferred = this.$q.defer();
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "ulLotCode":        this.snUpperLevelFilter.ulLotCode ? this.snUpperLevelFilter.ulLotCode : null,
            "ulSerialNumber":   this.snUpperLevelFilter.ulSerialNumber ? this.snUpperLevelFilter.ulSerialNumber : null,
            "ulHeatCode":       this.snUpperLevelFilter.ulHeatCode ? this.snUpperLevelFilter.ulHeatCode : null,
            "ulDateCode":       this.snUpperLevelFilter.ulDateCode ? this.snUpperLevelFilter.ulDateCode : null,
            "workOrder":        this.snUpperLevelFilter.workOrder ? this.snUpperLevelFilter.workOrder : null,
            "ulReceiverNumber": this.snUpperLevelFilter.ulReceiverNumber ? this.snUpperLevelFilter.ulReceiverNumber : null,
            "ulTraceCode":      this.snUpperLevelFilter.ulTraceCode ? this.snUpperLevelFilter.ulTraceCode : null
        };
        this.tcDetailService.filterTraceableConfiguration( params ).then( data => {
            $log.info( "getTcLowerLevelList: ", data );
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#warningMessageTcMassDataEntry' ).modal( 'show' );
            } else {
                while ( this.tcLowerLevelList.length > 0 ) {
                    this.tcLowerLevelList.pop();
                }
                for ( let item of data.itemList ) {
                    if ( item.snUpperLevel.rstatus !== 'A' ) {
                        console.log( `HAS NON A R STATUS: ${JSON.stringify( item.snUpperLevel )}` );
                    }
                    for ( let snLowerLevel of item.lowerConfigurationList ) {
                        let entry = {
                            "ulSerialNumber":   item.snUpperLevel.ulSerialNumber,
                            "isConfigComplete": item.snUpperLevel.isConfigComplete
                        };
                        for ( let key in snLowerLevel ) {
                            entry[key] = snLowerLevel[key];
                        }
                        this.tcLowerLevelList.push( entry );
                    }
                }
                this.nextId = 0;
                this.tcLowerLevelList.forEach( function ( element ) {
                    element.id = this.nextId++;
                }, this );
                this.tcModifiedLowerLevelList = [];
                for ( let row of this.tcLowerLevelList ) {
                    if ( row.isConfigComplete !== 'T' ) {
                        this.tcModifiedLowerLevelList.push( this.convertRow( row, false, false, false ) );
                    }
                }
                this.mapSource = new DevExpress.data.DataSource( {
                    "store":    this.tcLowerLevelList,
                    "paginate": false
                } );
                //if (this.snUpperLevel.isConfigComplete == 'T') {
                //    this.userCanEditLower = false;
                //    this.tcLowerLevelListCanEdit = this.userCanEditLower;
                //    this.domain.snUpperLevel = this.snUpperLevel;
                //}
                this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig( this.vari[0] );
                // wait to apply filter so all is prepped before we do
                this.$timeout( this.filterChange, 1000, true, this );
                return deferred.resolve( [] );
            }
        } );
        return deferred.promise;
    }

    getDrillDownData () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();

        if ( rows && rows.length > 0 ) {
            let row = rows[0];

            let params = {
                "serialNumber": row.llSerialNumber,
                "partNumber":   row.llPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.getTcDetailData( params ).then( message => {
                if ( message ) {
                    self.warningMessage = self.vari[0].LL_CONFIGURATION_NOT_FOUND;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                } else {
                    self.tcdomain.partNumberList.push( row.llPartNumber );
                    self.tcdomain.partList.push( { "partNo": self.snUpperLevel.ulPartNumber, "ulsn": self.snUpperLevel.ulsn } );
                }
            } );
        }
    }

    getDrillUpData () {
        if ( this.snUpperLevel ) {
            let params = {
                "serialNumber": this.snUpperLevel.ulSerialNumber,
                "partNumber":   this.snUpperLevel.ulPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            this.tcDetailService.getDrillUpTraceableConfig( params )
                .then( data => self.tcShowData( data ) )
                .then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0].UL_CONFIGURATION_NOT_FOUND;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    } else {
                        self.tcdomain.partList.splice( self.tcdomain.partList.length - 1, 1 );
                    }
                } );
        }
    }

    onGetPart ( item ) {
        if ( item ) {
            let index = this.tcdomain.partList.findIndex( d=> d == item );
            if ( this.tcdomain.partList.length - 1 != index ) {
                let params = {
                    "ulsn":         item.ulsn,
                    "businessUnit": this.userData.businessUnit
                };
                let self = this;
                this.getTcDetailData( params ).then( message => {
                    if ( message ) {
                        self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    } else {
                        self.tcdomain.partList.splice( index + 1, self.tcdomain.partList.length - index - 1 );
                    }
                } );
            }
        }
    }

    tcShowData ( data ) {
        let self = this;
        $log.info( "getTcLowerLevelList: ", data );
        if ( data.message ) {
            return data.message;
        } else {
            self.currentLowerRecord = null;
            let dataGrid = getGridInstance( self.tcLowerLevelGridContainer );
            dataGrid.clearSelection();
            self.tcLowerLevelList = data.lowerConfigurationList;
            self.tcLowerLevelList.forEach( function ( element ) {
                element.id = this.nextId++;
            }, this );
            self.tcOldLowerLevelList = self.tcLowerLevelList.slice( 0 );
            self.tcModifiedLowerLevelList = [];
            for ( let row of self.tcLowerLevelList ) {
                self.tcModifiedLowerLevelList.push( self.convertRow( row, false, false, false ) );
            }
            if ( self.tcLowerLevelList.length > 0 ) {
                self.enableConfirmRow = self.domain.snPwadmin.allowLowerQaConfirm === 'T';
            } else {
                self.enableConfirmRow = false;
                self.showConfirmRow = self.allowShowConfirmRow;
                self.showUnconfirmRow = false;
            }
            self.mapSource = new DevExpress.data.DataSource( {
                "store":    self.tcLowerLevelList,
                "paginate": false,
                "key":      "id"
            } );
            self.snUpperLevel = data.snUpperLevel;
            if ( self.snUpperLevel.isConfigComplete == 'T' ) {
                self.userCanEditLower = false;
                this.configurationComplete = true;
                self.isScreenViewOnly = true;
                self.gridCanEdit = self.userCanEditLower;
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
        if ( this.massDataEntry ) {
            this.toggleMassUpdateGridConfig( false );
            // this.tcLowerAuditGridConfig = this.getLowerAuditGridConfig( this.vari[0], false );
            this.massDataEntry = false;
            $( "#massDataEntry" ).removeClass( "btn-info" );
            this.getTcLowerLevelList();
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
        
    clickSave(snUpperLevel, sfeTcDetailFrom){
        snUpperLevel.isUpperLevelCommentsChange = this.isUpperLevelCommentsChange;
        console.log('clickSave');
        this.dataService.updateSnUpperLevel(snUpperLevel).then(data =>{
        let message = data.message;
            if ( message ) {
                console.log('message',message);
            } else {
                this.isUpperLevelCommentsChange = true;
                sfeTcDetailFrom.$pristine = true;
                self.snUpperLevel = data.snUpperLevel;
                self.upperLevelComments = data.upperLevelComments;
            }
        });
    }

    clickCancel(sfeTcDetailFrom){
        window.history.back();
        sfeTcDetailFrom.$pristine = true;
    }

    changeState () {
        this.continueWithoutSaving = true;
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            this.$state.go( this.goingToStateWithoutSaving, {} );
        }
    }

     cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                 if ( !this.continueWithoutSaving ) {
                    this.goingToStateWithoutSaving = super.getGoingToState();
                    event.preventDefault();
                    doLogout = false;
                    this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                    angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                }
                super.cleanup();
                doLogout = false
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

    upperLevelAudit () {
         
        this.tcUpperLevelAuditGridConfig = this.getUpperAuditGridConfig( this.vari[0] );
        let params = {};
        params.businessUnit =  this.userData.businessUnit;
        params.ulSerialNumber = this.snUpperLevel.ulSerialNumber;
        var self = this;
        this.tcDetailService.getTcUpperLevelAudit( params ).then ( data => {
            $log.info( "getTcUpperLevelAudit: ", data );
            let message = data.message;
            if ( message ) {
                self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            } else {
                self.tcUpperLevelAuditList = data.tcList;

                 angular.element( '#upperLevelAuditModal' ).modal( 'show' );
            }
             this.tcLowerAuditGridConfig = this.getLowerLevelAuditGridConfig( this.vari[0] );
             this.onCurrentSelectedUpperLevelAuditRow(self.tcUpperLevelAuditList[0]);  
        } );       
    }

    getUpperAuditGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tcDetailService.getUpperLevelGridColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if ( e.selectedRowsData.length > 0 ) {
                let row = e.selectedRowsData;
                this.onCurrentSelectedUpperLevelAuditRow(row[0]);
            }
        };
        return gridConfig;
    }

onCurrentSelectedUpperLevelAuditRow(row){               
    this.loadUpperLevelAuditCommentAttachments( row);
                // get data from server       
                let params = {};
                params.businessUnit = this.snUpperLevel.businessUnit;
                params.ulsn = this.snUpperLevel.ulsn;
                params.ulRev = row.ulRev;               
                params.partNumber = row.ulPartNumber;
                var self = this;

            this.tcDetailService.getTcLowerLevelAudit( params ).then ( data => {
            $log.info( "getTcLowerAudit: ", data );
            let message = data.message;
            if ( message ) {
                console.log('message',message);
            } else {
                self.tcLowerAuditList = data.lowerLevelHistList;
                this.loadLowerLevelAuditCommentAttachments( self.tcLowerAuditList[0] );
            }
        } );
}
    getLowerLevelAuditGridConfig(lang){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tcDetailService.getLowerLevelAuditGridColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if ( e.selectedRowsData.length > 0 ) {
                let row = e.selectedRowsData;
                this.loadLowerLevelAuditCommentAttachments(row[0]);
            }
        };

        return gridConfig;    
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

    selectMassDataEntry () {
        this.tcLowerLevelList = [];
        this.toggleMassUpdateGridConfig( true );
        $( "#shopView" ).removeClass( "btn-info" );
        $( "#fullView" ).removeClass( "btn-info" );
        $( "#massDataEntry" ).addClass( "btn-info" );
    }

    toggleMassUpdateGridConfig ( activateMassUpdate ) {
        let gridInstance = getGridInstance( this.tcLowerLevelGridContainer );
        let selectionMode = activateMassUpdate ? "multiple" : "single";
        gridInstance.beginUpdate();
        gridInstance.option( 'selection.mode', selectionMode );
        gridInstance.columnOption( "ulSerialNumber", "visible", activateMassUpdate );
        gridInstance.columnOption( "partDesc", "visible", !activateMassUpdate );
        gridInstance.columnOption( "partCriticality", "visible", !activateMassUpdate );
        gridInstance.columnOption( "drawingRev", "visible", !activateMassUpdate );
        gridInstance.columnOption( "drawingNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llOrder", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llQtyType", "visible", !activateMassUpdate );
        gridInstance.columnOption( "totalQuantity", "visible", !activateMassUpdate );
        gridInstance.columnOption( "traceByShelfLife", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llUlsn", "visible", activateMassUpdate );
        gridInstance.columnOption( "llsn", "visible", activateMassUpdate );
        gridInstance.columnOption( "llComponentFindNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentLnNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentType", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentRelease", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentReleaseDate", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llComponentBomConfigId", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llMakeBuy", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llEffectStartDate", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llEffectEndDate", "visible", !activateMassUpdate );
        gridInstance.columnOption( "storedUid", "visible", !activateMassUpdate );
        gridInstance.columnOption( "concatenatedUid", "visible", !activateMassUpdate );
        gridInstance.columnOption( "lifeCycleDuration", "visible", !activateMassUpdate );
        gridInstance.columnOption( "timeControlledItem", "visible", !activateMassUpdate );
        gridInstance.columnOption( "lineReplaceableUnit", "visible", !activateMassUpdate );
        gridInstance.columnOption( "customerReportable", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llCustCode", "visible", !activateMassUpdate );
        gridInstance.columnOption( "rawUid", "visible", !activateMassUpdate );
        gridInstance.columnOption( "uidConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "dateConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "whoConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "buildComment", "visible", !activateMassUpdate );
        gridInstance.columnOption( "componentRev", "visible", !activateMassUpdate );
        gridInstance.columnOption( "whoModified", "visible", !activateMassUpdate );
        gridInstance.columnOption( "dateModified", "visible", !activateMassUpdate );
        gridInstance.columnOption( "qaConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "dateQaConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "whoQaConfirmed", "visible", !activateMassUpdate );
        gridInstance.columnOption( "supplier", "visible", !activateMassUpdate );
        gridInstance.columnOption( "externallyManaged", "visible", !activateMassUpdate );
        gridInstance.columnOption( "faiNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "llPartPlanner", "visible", !activateMassUpdate );
        gridInstance.columnOption( "phantomNextAssembly", "visible", !activateMassUpdate );
        gridInstance.columnOption( "externallyManaged", "visible", !activateMassUpdate );
        gridInstance.columnOption( "ecpNumber", "visible", !activateMassUpdate );
        gridInstance.columnOption( "lotCode", "caption", !activateMassUpdate ? this.vari[0].LOT_CODE : this.vari[0].LOWER_LEVEL_LOT_CODE );
        gridInstance.columnOption( "dateCode", "caption", !activateMassUpdate ? this.vari[0].DATE_CODE : this.vari[0].LOWER_LEVEL_DATE_CODE );
        gridInstance.columnOption( "receiverNumber", "caption", !activateMassUpdate ? this.vari[0].RECEIVER_NUMBER : this.vari[0].LOWER_LEVEL_RECEIVER_NUMBER );
        gridInstance.columnOption( "heatCode", "caption", !activateMassUpdate ? this.vari[0].HEAT_CODE : this.vari[0].LOWER_LEVEL_HEAT_CODE );
        gridInstance.columnOption( "traceCode", "caption", !activateMassUpdate ? this.vari[0].TRACE_CODE : this.vari[0].LOWER_LEVEL_TRACE_CODE );
        gridInstance.endUpdate();
        this.massDataEntry = true;
    }

    getSnSetUp () {
        this.tcDetailService.getSnSetup().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#warningMessageTcDetail" ).modal( 'show' );
            } else {
                this.snSetupObj = data.snSetup;
            }
        } );
    }

    deviceApproveClick () {
        if ( !this.snSetupObj.deviceApprSkillLevel || this.userData.empSkillLevel.includes( this.snSetupObj.deviceApprSkillLevel ) ) {
            this.promptForPasswordValidation();
        } else {
            this.warningMessage = this.vari[0].SKILL_LEVEL_REQUIRED_TO_PERFORM_DEVICE_APPROVAL.replace( "%1%", this.snSetupObj.deviceApprSkillLevel );
            angular.element( "#warningMessageTcDetail" ).modal( 'show' );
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
                    this.tcdomain.snPwadmin = this.snPwadmin;
                }
            } );
    }

    promptForPasswordValidation () {
        if ( this.snPwadmin.forcePwOnDeviceAppr == "T" ) {
            angular.element( "#forcePasswordModal" ).modal( "show" );
        } else {
            this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval' );
        }
    }

    validateUserPassword () {
        if ( this.password && this.password.trim() != '' ) {
            let params = {
                "loginId":  this.userData.loginId,
                "password": this.password
            };
            this.dataService.supervisorAuthenticate( params ).then( data => {
                if ( data.data.message ) {
                    if ( data.data.message == "INVALID_LOGIN_PASS" ) {
                        this.warningMessage = this.vari[0].INVALID_LOGINID_PASSWORD_COMBINATION_FOR_DEVICE_APPR;
                    } else if ( data.data.message == "CONTACT_SYSTEM_ADMIN" ) {
                        this.warningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN;
                    } else if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                    }
                    angular.element( "#warningMessageTcDetail" ).modal( "show" );
                } else {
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
        dataGrid.selectRows( [ this.currentLowerRecord.id ], false );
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

    apply () {
        this.updateRows();
    }

    cancel () {
        this.getTcLowerLevelList();
    }

    confirmRow () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        this.validateRows( rows ).then( () => {
            let today = new Date();
            let date = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;
            for ( let row of rows ) {
                row.qaConfirmed = 'T';
                row.whoQaConfirmed = this.userData.loginId;
                row.dateQaConfirmed = date;
                this.updateModifiedRow( this.convertRow( row, false, true, false ) );
            }
            this.showUnconfirmRow = this.allowShowConfirmRow;
            this.showConfirmRow = false;
        }, () => {
        } );
    }

    unconfirmRow () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        for ( let row of rows ) {
            if ( row.qaConfirmed === 'T' ) {
                row.qaConfirmed = 'F';
                row.whoQaConfirmed = null;
                row.dateQaConfirmed = null;
                this.updateModifiedRow( this.convertRow( row, false, true, false ) );
            }
        }
        this.showConfirmRow = this.allowShowConfirmRow;
        this.showUnconfirmRow = false;
    }

    updateModifiedRow ( row ) {
        if ( row.isConfigComplete !== 'T' ) {
            for ( let i = 0; i < this.tcModifiedLowerLevelList.length; i++ ) {
                let existingRow = this.tcModifiedLowerLevelList[i];
                if ( row.businessUnit == existingRow.businessUnit && row.llsn == existingRow.llsn ) {
                    this.tcModifiedLowerLevelList.splice( i, 1, row );
                    return;
                }
            }
            if ( row.isModified ) {
                row.isModified = false;
                row.isInserted = true;
            }
            this.tcModifiedLowerLevelList.push( row );
        }
    }

    cloneFields ( ourObject, fields ) {
        if ( ourObject === null || typeof ourObject !== 'object' ) {
            return ourObject;
        }
        let copy = {};
        for ( let field of fields ) {
            if ( ourObject[field] !== undefined ) {
                copy[field] = ourObject[field];
            } else {
                copy[field] = null;
            }
        }
        return copy;
    }

    convertRow ( row, isDeleted, isModified, isInserted ) {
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
            'totalQuantity',
            'lowerLevelComments',
        ];
        let rowCopy = this.cloneFields( row, fields );
        rowCopy.isDeleted = isDeleted;
        rowCopy.isModified = isModified;
        rowCopy.isInserted = isInserted;
        rowCopy.validateLotCode = false;
        rowCopy.isTextRevised = row.isLowerLevelTextRevised ? true : false;
        return rowCopy;
    }

    updateRows () {
        if ( !this.massDataEntry ) {
            let params = {
                "loginId":                this.userData.loginId,
                "businessUnit":           this.userData.businessUnit,
                "ulsn":                   this.snUpperLevel.ulsn,
                "ulRev":                  this.snUpperLevel.ulRev,
                "lowerConfigurationList": this.tcModifiedLowerLevelList
            };
            this.tcDetailService.updateTcLowerLevel( params ).then( data => {
                if ( data.success === 'T' ) {
                    this.getTcLowerLevelList();
                }
            } );
        } else {
            let rows = [];
            for ( let row of this.tcModifiedLowerLevelList ) {
                if ( row.isConfigComplete !== 'T' ) {
                    rows.push( row );
                }
            }
            let upperLevels = [];
            for ( let row of rows ) {
                let upperLevel = this.findUpperLevel( upperLevels, this.userData.businessUnit, row.llUlsn, row.ulRev );
                upperLevel.lowerConfigurationList.push( row );
            }
            let filteredUpperLevels = [];
            for ( let upperLevel of upperLevels ) {
                for ( let lowerLevel of upperLevel.lowerConfigurationList ) {
                    if ( lowerLevel.isDeleted || lowerLevel.isModified || lowerLevel.isInserted ) {
                        filteredUpperLevels.push( upperLevel );
                        break;
                    }
                }
            }
            this.actuallyUpdateRows( filteredUpperLevels );
        }
    }

    findUpperLevel ( upperLevels, businessUnit, ulsn, ulRev ) {
        for ( let upperLevel of upperLevels ) {
            if ( upperLevel.businessUnit === businessUnit && upperLevel.ulsn === ulsn && upperLevel.ulRev == ulRev ) {
                return upperLevel;
            }
        }
        let upperLevel = {
            "loginId":                this.userData.loginId,
            "businessUnit":           businessUnit,
            "ulsn":                   ulsn,
            "ulRev":                  ulRev,
            "lowerConfigurationList": []
        };
        upperLevels.push( upperLevel );
        return upperLevel;
    }

    actuallyUpdateRows ( upperLevels ) {
        if ( upperLevels.length > 0 ) {
            this.tcDetailService.updateTcLowerLevel( upperLevels[0] ).then( data => {
                upperLevels.splice( 0, 1 );
                this.actuallyUpdateRows( upperLevels );
            } );
        } else {
            this.getTcLowerLevelList();
        }
    }

    validateRows ( rows ) {
        let deferred = this.$q.defer();
        deferred.resolve( [] ); // Change this later;
        return deferred.promise;
    }

    completeTc () {
        var self = this;
        if ( this.configurationComplete != true ) {
            this.completeValadations().then( e => {
                console.log( self.snUpperLevel );
                var params = {
                    "snUpperLevel": self.snUpperLevel,
                    "businessUnit": self.userData.businessUnit
                };
                self.tcDetailService.completeTraceableConfigureation( params ).then( data => {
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
                            self.gridCanEdit = self.userCanEditLower;
                            self.domain.snUpperLevel = self.snUpperLevel;
                        }
                        self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari[0] );
                        self.isScreenViewOnly = true;
                        // wait to apply filter so all is prepped before we do
                        self.$timeout( self.filterChange, 1000, true, self );
                    }
                } );
            }, reason => {
                self.warningMessage = reason;
            } );
        }
    }

    completeValadations () {
        var self = this;
        return new Promise( ( resolve, reject ) => {
            self.ulValInvokeTrace( self ).then( a => {
                self.ulValQaCOnfirmation( self ).then( b => {
                    self.ulValRevDiffernce( self ).then( c => {
                        self.ulValSoftwareReq( self ).then( d => {
                            self.ulValLlConfigsComp( self ).then( e => {
                                resolve( true );
                            }, reason => {
                                reject( reason );
                            } );
                        }, reason => {
                            reject( reason );
                        } );
                    }, reason => {
                        reject( reason );
                    } );
                }, reason => {
                    reject( reason );
                } );
            }, reason => {
                reject( reason );
            } );
        } );
    }

    ulValInvokeTrace ( self ) {
        //Invoke Traceability Control in Configuration Management
        return new Promise( ( resolve, reject ) => {
            if ( self.tcdomain.snSetup.invokeTraceControl == "M" || self.tcdomain.snSetup.invokeTraceControl == "P" ) {
                var traceByList = [];
                self.tcLowerLevelList.forEach( function ( element ) {
                    if ( element.traceBySerialNumber == "T" && element.llSerialNumber == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SERIAL_NUMBER;
                        traceByList.push( traceby );
                    }
                    if ( element.traceByLotCode == "T" && element.lotCode == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_LOT_CODE;
                        traceByList.push( traceby );
                    }
                    if ( element.traceByDateCode == "T" && element.dateCode == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_DATE_CODE;
                        traceByList.push( traceby );
                    }
                    if ( element.traceByReceiverNumber == "T" && element.receiverNumber == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_RECEIVER_NUMBER;
                        traceByList.push( traceby );
                    }
                    if ( element.traceByHeatCode == "T" && element.heatCode == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_HEAT_CODE;
                        traceByList.push( traceby );
                    }
                    if ( element.traceByTraceCode == "T" && element.traceCode == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_TRACE_CODE;
                        traceByList.push( traceby );
                    }
                    if ( element.traceByWorkOrder == "T" && element.workOrder == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_WORK_ORDER;
                        traceByList.push( traceby );
                    }
                    // if(self.snSetup.ignoreTraceByUid == "F" && element.traceByUid == "T" && element. == null){
                    //     let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_UID;
                    //     traceByList.push(traceby);
                    // }
                    if ( element.traceByShelfLife == "T" && element.lifeCycleDuration == null ) {
                        let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SHELF_LIFE;
                        traceByList.push( traceby );
                    }
                } );

                if ( traceByList.length > 0 ) {
                    self.warningMessage = self.vari[0].TC_REQUIRED_ASSOCIATED_FIELD;
                    self.warningMessage = self.warningMessage.replace( "%1%", traceByList );

                    if ( self.tcdomain.snSetup.invokeTraceControl == "M" ) {
                        self.modalYesEvent = self.llInvokeTraceContinue;
                        self.modalNoEvent = self.llInvokeTraceCancel;
                        angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                        //defer continue message click
                        self.UlCompleteDefer.llInvokeTraceDefer = $.Deferred();
                        self.UlCompleteDefer.llInvokeTraceDefer.done( e => {
                            resolve( true );
                        } );
                    } else {
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        reject( self.warningMessage );
                    }
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        } );
    }

    ulValQaCOnfirmation ( self ) {
        //Enable Lower Level QA Confirmation
        return new Promise( function ( resolve, reject ) {
            var lowerQaConfList = [];
            if ( self.tcdomain.snSetup.enableLowerQaConfirm == "T" ) {
                self.tcLowerLevelList.forEach( function ( element ) {
                    if ( element.qaConfirmed == "F" ) {
                        lowerQaConfList.push( element.llPartNumber );
                    }
                } );
                if ( lowerQaConfList.length > 0 ) {
                    self.warningMessage = self.vari[0].QA_NOT_CONFIRMED;
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    reject( self.warningMessage );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        } );
    }

    ulValRevDiffernce ( self ) {
        //Allow Revision Difference
        return new Promise( function ( resolve, reject ) {
            if ( self.tcdomain.snSetup.activateRevDiffCheck == "T" ) {
                let elementList = [];
                self.tcLowerLevelList.forEach( function ( element ) {
                    if ( element.allowRevDifference == "F" ) {
                        if ( element.llDesignRevision != element.llPartRevision ) {
                            elementList.push( element.llPartNumber );
                        }
                    }
                } );
                if ( elementList.length > 0 ) {
                    self.warningMessage = self.vari[0].DESIGN_AND_BUILD_REV_MISMATCH;
                    self.warningMessage = self.warningMessage.replace( "%1%", elementList );
                    angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    reject( self.warningMessage );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        } );
    }

    ulValLlConfigsComp ( self ) {
        //All lower level configurations are complete
        return new Promise( function ( resolve, reject ) {
            if ( self.tcdomain.snSetup.validateLowerLevelComplete == "M" || self.tcdomain.snSetup.validateLowerLevelComplete == "P" ) {
                let params = {
                    "ulsn":         self.snUpperLevel.ulsn,
                    "businessUnit": self.userData.businessUnit,
                };
                self.tcDetailService.tcUlCompletionValidation( params ).then( data => {
                    if ( data.lowerLevelCompleted == true ) {
                        resolve( true );
                    } else {
                        if ( self.tcdomain.snSetup.validateLowerLevelComplete == "M" ) {
                            self.warningMessage = self.vari[0].ONE_OR_MORE_LL_TC_IS_NOT_COMPLETED;
                            self.warningMessage = self.warningMessage.replace( "%1%", data.records );
                            self.modalYesEvent = self.llCompleteContinue;
                            self.modalNoEvent = self.llCompleteCancel;
                            angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                            //defer continue message click
                            self.UlCompleteDefer.llCompleteDefer = $.Deferred();
                            self.UlCompleteDefer.llCompleteDefer.done( e => {
                                resolve( true );
                            } );
                        } else {
                            self.warningMessage = self.vari[0].TC_LL_TC_NOT_COMPLETED;
                            self.warningMessage = self.warningMessage.replace( "%1%", data.records );
                            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                            reject( self.warningMessage );
                        }
                    }
                } );
            } else {
                resolve( true );
            }
        } );
    }

    ulValSoftwareReq ( self ) {
        //softwareReqired
        return new Promise( function ( resolve, reject ) {
            var softwareList = [];
            self.tcLowerLevelList.forEach( function ( element ) {
                if ( element.softwareRequired == "T" && element.softwareCscName == null && element.softwareVersion == null ) {
                    softwareList.push( element.llPartNumber );
                }
            } );
            if ( softwareList.length > 0 ) {
                self.modalYesEvent = self.llSoftwareReqContinue;
                self.modalNoEvent = self.llSoftwareReqCancel;
                angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                //defer continue message click
                self.UlCompleteDefer.llSoftwareReqDefer = $.Deferred();
                self.UlCompleteDefer.llSoftwareReqDefer.done( e => {
                    resolve( true );
                } );
            } else {
                resolve( true );
            }
        } );
    }

    llCompleteContinue () {
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llCompleteDefer.resolve( true );
    }
    llCompleteCancel () {
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }
    llInvokeTraceContinue () {
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llInvokeTraceDefer.resolve( true );
    }
    llInvokeTraceCancel () {
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }
    llSoftwareReqContinue () {
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
        this.UlCompleteDefer.llSoftwareReqDefer.resolve( true );
    }
    llSoftwareReqCancel () {
        angular.element( '#continueMessageTcDetail' ).modal( 'hide' );
    }

    modelContinue () {
        this.modalYesEvent();
        this.modalYesEvent = null;
    }

    modelCancel () {
        this.modalNoEvent();
        this.modalNoEvent = null;
    }

    checkSnUpperLevelFilterChange () {
        return this.oldSnUpperLevelFilter.ulLotCode != this.snUpperLevelFilter.ulLotCode
            || this.oldSnUpperLevelFilter.ulSerialNumber != this.snUpperLevelFilter.ulSerialNumber
            || this.oldSnUpperLevelFilter.ulHeatCode != this.snUpperLevelFilter.ulHeatCode
            || this.oldSnUpperLevelFilter.ulDateCode != this.snUpperLevelFilter.ulDateCode
            || this.oldSnUpperLevelFilter.workOrder != this.snUpperLevelFilter.workOrder
            || this.oldSnUpperLevelFilter.ulReceiverNumber != this.snUpperLevelFilter.ulReceiverNumber
            || this.oldSnUpperLevelFilter.ulTraceCode != this.snUpperLevelFilter.ulTraceCode;
    }

    updateOldSnUpperLevelFilter () {
        this.oldSnUpperLevelFilter.ulLotCode = this.snUpperLevelFilter.ulLotCode;
        this.oldSnUpperLevelFilter.ulSerialNumber = this.snUpperLevelFilter.ulSerialNumber;
        this.oldSnUpperLevelFilter.ulHeatCode = this.snUpperLevelFilter.ulHeatCode;
        this.oldSnUpperLevelFilter.ulDateCode = this.snUpperLevelFilter.ulDateCode;
        this.oldSnUpperLevelFilter.workOrder = this.snUpperLevelFilter.workOrder;
        this.oldSnUpperLevelFilter.ulReceiverNumber = this.snUpperLevelFilter.ulReceiverNumber;
        this.oldSnUpperLevelFilter.ulTraceCode = this.snUpperLevelFilter.ulTraceCode;
    }

    rowUpdating ( e ) {
        $log.info( 'rowUpdating:e', e );
        // this.stopNav = true;
        // if((e.oldData.softwareRequired == "F" && ((!e.oldData.softwareVersion && !e.newData.softwareVersion) || (e.oldData.softwareVersion && e.oldData.softwareVersion == "") || (!e.oldData.softwareCscName && !e.newData.softwareCscName) || (e.oldData.softwareCscName && e.oldData.softwareCscName == "") ))){
        //     e.cancel = true
        //     this.warningMessage = "Software Name and Version entry is required for Lower Level Part Numbers ("+ e.oldData.llPartNumber +") that have not been entered."
        //     angular.element( '#warningMessageTcDetail' ).modal( 'show' );
        //     getGridInstance(this.tcLowerLevelGridContainer ).selectRows([e.oldData], false);
        //     return
        // }
        if ( e.newData.llSerialNumber || e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "" ) {
            e.newData.llSerialNumber = angular.uppercase( e.newData.llSerialNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateSerialNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.heatCode || e.newData.heatCode === "" && e.oldData.heatCode !== "" ) {
            e.newData.heatCode = angular.uppercase( e.newData.heatCode );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateHeatCode = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== "" ) {
            e.newData.lotCode = angular.uppercase( e.newData.lotCode );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateLotCode = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.traceCode || e.newData.traceCode === "" && e.oldData.traceCode !== "" ) {
            e.newData.traceCode = angular.uppercase( e.newData.traceCode );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateTraceCode = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.dateCode || e.newData.dateCode === "" && e.oldData.dateCode !== "" ) {
            e.newData.dateCode = angular.uppercase( e.newData.dateCode );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateDateCode = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.workOrder || e.newData.workOrder === "" && e.oldData.workOrder !== "" ) {
            e.newData.workOrder = angular.uppercase( e.newData.workOrder );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateWorkOrder = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            e.newData.receiverNumber = angular.uppercase( e.newData.receiverNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateReceiverNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            e.newData.receiverNumber = angular.uppercase( e.newData.receiverNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateReceiverNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            e.newData.receiverNumber = angular.uppercase( e.newData.receiverNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateReceiverNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            e.newData.receiverNumber = angular.uppercase( e.newData.receiverNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateReceiverNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            e.newData.receiverNumber = angular.uppercase( e.newData.receiverNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateReceiverNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            e.newData.receiverNumber = angular.uppercase( e.newData.receiverNumber );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
                e.oldData.validateReceiverNumber = true;
                this.skipLowerLevelValidation = false;
            }
        }
        if ( !e.newData.lotCode ) {
            e.oldData.validateLotCode = false;
        }
        if ( !e.newData.heatCode ) {
            e.oldData.validateHeatCode = false;
        }
        if ( !e.newData.dateCode ) {
            e.oldData.validateDateCode = false;
        }
        if ( !e.newData.traceCode ) {
            e.oldData.validateTraceCode = false;
        }
        if ( !e.newData.workOrder ) {
            e.oldData.validateWorkOrder = false;
        }
        if ( !e.newData.receiverNumber ) {
            e.oldData.validateReceiverNumber = false;
        }
        // if(angular.isArray(e.oldData.lotCodeList)){
        //    if(e.oldData.lotCodeList.length > 1){
        //        if(e.oldData.lotCodeList[0] == e.newData.lotCode || e.oldData.lotCodeList[1] == e.newData.lotCode){
        //            e.oldData.validateLotCode = false;
        //        }
        //    }
        // }
        if ( ( e.newData.llPartNumber || e.newData.llPartNumber === "" && e.oldData.llPartNumber !== "" ) ||
            ( e.newData.llSerialNumber || e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "" ) ||
            ( e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== "" ) ||
            ( e.newData.dateCode || e.newData.dateCode === "" && e.oldData.dateCode !== "" ) ||
            ( e.newData.traceCode || e.newData.traceCode === "" && e.oldData.traceCode !== "" ) ||
            ( e.newData.heatCode || e.newData.heatCode === "" && e.oldData.heatCode !== "" ) ||
            ( e.newData.workOrder || e.newData.workOrder === "" && e.oldData.workOrder !== "" ) ||
            ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) ||
            ( e.newData.llDesignRevision || e.newData.llDesignRevision === "" && e.oldData.llDesignRevision !== "" ) ||
            ( e.newData.llPartRevision || e.newData.llPartRevision === "" && e.oldData.llPartRevision !== "" ) ||
            ( e.newData.allowRevDifference || e.newData.allowRevDifference === "" && e.oldData.allowRevDifference !== "" ) ||
            ( e.newData.drawingRev || e.newData.drawingRev === "" && e.oldData.drawingRev !== "" ) ||
            ( e.newData.drawingNumber || e.newData.drawingNumber === "" && e.oldData.drawingNumber !== "" ) ||
            ( e.newData.llQuantity || e.newData.llQuantity === "" && e.oldData.llQuantity !== "" ) ||
            ( e.newData.llRefDesignator || e.newData.llRefDesignator === "" && e.oldData.llRefDesignator !== "" ) ||
            ( e.newData.llQtyType || e.newData.llQtyType === "" && e.oldData.llQtyType !== "" ) ||
            ( e.newData.totalQuantity || e.newData.totalQuantity === "" && e.oldData.totalQuantity !== "" ) ||
            ( e.newData.traceBySerialNumber || e.newData.traceBySerialNumber === "" && e.oldData.traceBySerialNumber !== "" ) ||
            ( e.newData.traceByLotCode || e.newData.traceByLotCode === "" && e.oldData.traceByLotCode !== "" ) ||
            ( e.newData.traceByDateCode || e.newData.traceByDateCode === "" && e.oldData.traceByDateCode !== "" ) ||
            ( e.newData.traceByReceiverNumber || e.newData.traceByReceiverNumber === "" && e.oldData.traceByReceiverNumber !== "" ) ||
            ( e.newData.traceByHeatCode || e.newData.traceByHeatCode === "" && e.oldData.traceByHeatCode !== "" ) ||
            ( e.newData.traceByTraceCode || e.newData.traceByTraceCode === "" && e.oldData.traceByTraceCode !== "" ) ||
            ( e.newData.traceByWorkOrder || e.newData.traceByWorkOrder === "" && e.oldData.traceByWorkOrder !== "" ) ||
            ( e.newData.traceByUid || e.newData.traceByUid === "" && e.oldData.traceByUid !== "" ) ||
            ( e.newData.traceByShelfLife || e.newData.traceByShelfLife === "" && e.oldData.traceByShelfLife !== "" ) ||
            ( e.newData.softwareVersion || e.newData.softwareVersion === "" && e.oldData.softwareVersion !== "" ) ||
            ( e.newData.llCustCode || e.newData.llCustCode === "" && e.oldData.llCustCode !== "" ) ||
            ( e.newData.buildComment || e.newData.buildComment === "" && e.oldData.buildComment !== "" ) ||
            ( e.newData.supplier || e.newData.supplier === "" && e.oldData.supplier !== "" ) ||
            ( e.newData.faiNumber || e.newData.faiNumber === "" && e.oldData.faiNumber !== "" ) ||
            ( e.newData.ecpNumber || e.newData.ecpNumber === "" && e.oldData.ecpNumber !== "" ) ||
            ( e.newData.softwareCscName || e.newData.softwareCscName === "" && e.oldData.softwareCscName !== "" ) ) {
            // ||
            // (e.oldData.softwareRequired == "T" && ((!e.oldData.softwareVersion && !e.newData.softwareVersion) || (e.oldData.softwareVersion && e.oldData.softwareVersion == "")))) {
            if ( e.newData.llSerialNumber === undefined ) {
                e.newData.llSerialNumber = e.oldData.llSerialNumber;
            }
            if ( e.newData.lotCode === undefined ) {
                e.newData.lotCode = e.oldData.lotCode;
            }
            if ( e.newData.heatCode === undefined ) {
                e.newData.heatCode = e.oldData.heatCode;
            }
            if ( e.newData.traceCode === undefined ) {
                e.newData.traceCode = e.oldData.traceCode;
            }
            if ( e.newData.dateCode === undefined ) {
                e.newData.dateCode = e.oldData.dateCode;
            }
            if ( e.newData.llPartNumber === undefined ) {
                e.newData.llPartNumber = e.oldData.llPartNumber;
            }
            if ( e.newData.workOrder === undefined ) {
                e.newData.workOrder = e.oldData.workOrder;
            }
            if ( e.newData.receiverNumber === undefined ) {
                e.newData.receiverNumber = e.oldData.receiverNumber;
            }
            if ( e.newData.llDesignRevision === undefined ) {
                e.newData.llDesignRevision = e.oldData.llDesignRevision;
            }
            if ( e.newData.llPartRevision === undefined ) {
                e.newData.llPartRevision = e.oldData.llPartRevision;
            }
            if ( e.newData.allowRevDifference === undefined ) {
                e.newData.allowRevDifference = e.oldData.allowRevDifference;
            }
            if ( e.newData.drawingRev === undefined ) {
                e.newData.drawingRev = e.oldData.drawingRev;
            }
            if ( e.newData.drawingNumber === undefined ) {
                e.newData.drawingNumber = e.oldData.drawingNumber;
            }
            if ( e.newData.llQuantity === undefined ) {
                e.newData.llQuantity = e.oldData.llQuantity;
            }
            if ( e.newData.llQtyType === undefined ) {
                e.newData.llQtyType = e.oldData.llQtyType;
            }
            if ( e.newData.totalQuantity === undefined ) {
                e.newData.totalQuantity = e.oldData.totalQuantity;
            }
            if ( e.newData.softwareVersion === undefined ) {
                e.newData.softwareVersion = e.oldData.softwareVersion;
            }
            if ( e.newData.llCustCode === undefined ) {
                e.newData.llCustCode = e.oldData.llCustCode;
            }
            if ( e.newData.buildComment === undefined ) {
                e.newData.buildComment = e.oldData.buildComment;
            }
            if ( e.newData.llRefDesignator === undefined ) {
                e.newData.llRefDesignator = e.oldData.llRefDesignator;
            }
            if ( e.newData.supplier === undefined ) {
                e.newData.supplier = e.oldData.supplier;
            }
            if ( e.newData.faiNumber === undefined ) {
                e.newData.faiNumber = e.oldData.faiNumber;
            }
            if ( e.newData.ecpNumber === undefined ) {
                e.newData.ecpNumber = e.oldData.ecpNumber;
            }
            if ( e.newData.softwareCscName === undefined ) {
                e.newData.softwareCscName = e.oldData.softwareCscName;
            }
            if ( e.newData.traceByLotCode === undefined ) {
                e.newData.traceByLotCode = e.oldData.traceByLotCode;
            }
            if ( e.newData.traceByDateCode === undefined ) {
                e.newData.traceByDateCode = e.oldData.traceByDateCode;
            }
            if ( e.newData.traceByReceiverNumber === undefined ) {
                e.newData.traceByReceiverNumber = e.oldData.traceByReceiverNumber;
            }
            if ( e.newData.traceByHeatCode === undefined ) {
                e.newData.traceByHeatCode = e.oldData.traceByHeatCode;
            }
            if ( e.newData.traceByTraceCode === undefined ) {
                e.newData.traceByTraceCode = e.oldData.traceByTraceCode;
            }
            if ( e.newData.traceByWorkOrder === undefined ) {
                e.newData.traceByWorkOrder = e.oldData.traceByWorkOrder;
            }
            if ( e.newData.traceByUid === undefined ) {
                e.newData.traceByUid = e.oldData.traceByUid;
            }
            if ( e.newData.traceByShelfLife === undefined ) {
                e.newData.traceByShelfLife = e.oldData.traceByShelfLife;
            }

            e.newData.llPartNumber = angular.uppercase( e.newData.llPartNumber );
            $log.info( 'rowUpdating:$stateParams', this.$stateParams );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
            }
            if ( !this.skipLowerLevelValidation ) {
                this.currentLowerRecord = e.oldData;
                let d = $.Deferred();
                e.cancel = d.promise();
                this.validateLowerLevelRowInputs( e )
                    .then( data => {
                        if ( data.isValid ) {
                            e.oldData.traceBySerialNumber = data.traceBySerialNumber;
                            e.oldData.traceByLotCode = data.traceByLotCode;
                            e.oldData.traceByHeatCode = data.traceByHeatCode;
                            e.oldData.partDesc = data.partDesc;
                            d.resolve();
                        } else {
                            let errors = JSON.parse( data.invalidFieldMessage );
                            let warnings = JSON.parse( data.notFoundFieldMessage );
                            let inValidSnPnCombination = JSON.parse( data.notValidSnPnCombination );
                            if ( errors || inValidSnPnCombination ) {
                                d.reject();
                            } else {
                                d.resolve();
                            }
                            this.handleErrorAndWarnings( errors, warnings, inValidSnPnCombination, e, null );
                        //    this.successCheck = "F";
                        //    angular.element('#warningMessageTcDetail').modal('show');
                        //    let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
                        //    dataGrid.selectRows(e.oldData.id, false);
                        //    let row = dataGrid.getRowIndexByKey(e.oldData.id);
                        //    dataGrid.editCell(row, 'llPartNumber');
                        }
                    } );
            }
        }
        if ( e.newData.llRefDesignator || e.newData.llRefDesignator === "" && e.oldData.llRefDesignator !== "" ) {
            e.newData.llRefDesignator = angular.uppercase( e.newData.llRefDesignator );
            if ( !e.oldData.isInserted ) {
                e.oldData.isModified = true;
            }
        }
    }

    handleErrorAndWarnings ( errorString, warningString, inValidSnPnCombination, e, failedRow ) {
        let rowData = e ? e.oldData : failedRow;
        let invalidFields = "";
        let invalidFieldsArray = [];
        let notFoundFields = "";
        let notFoundFieldsArray = [];
        if ( inValidSnPnCombination ) {
            this.warningMessage = this.vari[0].THE_FOLLOWING_COMBINATIONS_OF_SN_PN_ARE_INVALID + " \n";
            let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
            Object.keys( inValidSnPnCombination ).some( function ( key, index, _arr ) {
                this.warningMessage += inValidSnPnCombination[key] + " \n";
                dataGrid.getCellElement( dataGrid.getRowIndexByKey( key ), "llPartNumber" ).addClass( "tip-red-background" );
                dataGrid.getCellElement( dataGrid.getRowIndexByKey( key ), "llSerialNumber" ).addClass( "tip-red-background" );
            }, this );
            getGridInstance( this.tcLowerLevelGridContainer ).selectRows( [ rowData.id ], false );
            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
        } else if ( errorString ) {
            Object.keys( errorString ).some( function ( key, index, _arr ) {
                switch ( key ) {
                    case "LOT_CODE":
                        invalidFields += this.vari[0].LOT_CODE;
                        invalidFieldsArray.push( "LOT_CODE" );
                        break;
                    case "DATE_CODE":
                        invalidFields += " " + this.vari[0].DATE_CODE;
                        invalidFieldsArray.push( "DATE_CODE" );
                        break;
                    case "TRACE_CODE":
                        invalidFields += " " + this.vari[0].TRACE_CODE;
                        invalidFieldsArray.push( "TRACE_CODE" );
                        break;
                    case "HEAT_CODE":
                        invalidFields += " " + this.vari[0].HEAT_CODE;
                        invalidFieldsArray.push( "HEAT_CODE" );
                        break;
                    case "WO":
                        invalidFields += " " + this.vari[0].WORK_ORDER;
                        invalidFieldsArray.push( "WO" );
                        break;
                    case "REC_NUM":
                        invalidFields += " " + this.vari[0].REC_NUM;
                        invalidFieldsArray.push( "REC_NUM" );
                        break;
                    case "PN":
                        invalidFields += " " + this.vari[0].PART_NUMBER;
                        invalidFieldsArray.push( "PN" );
                        break;
                    case "SN":
                        invalidFields += this.vari[0].SERIAL_NUMBER;
                        invalidFieldsArray.push( "SERIAL_NUMBER" );
                        break;
                }
                if ( invalidFieldsArray.length > 0 ) {
                    return true;
                }
            }, this );
        }
        if ( invalidFields.length > 0 ) {
            this.warningMessage = this.vari[0].FOLLOWING_FIELDS_ARE_INVALID + invalidFields;
            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
            this.showFailedCellRed( invalidFieldsArray, e );
        } else if ( warningString && !inValidSnPnCombination ) {
            Object.keys( warningString ).some( function ( key, index, _arr ) {
                switch ( key ) {
                    case "LOT_CODE":
                        notFoundFields += this.vari[0].LOT_CODE;
                        notFoundFieldsArray.push( "LOT_CODE" );
                        break;
                    case "DATE_CODE":
                        notFoundFields += " " + this.vari[0].DATE_CODE;
                        notFoundFieldsArray.push( "DATE_CODE" );
                        break;
                    case "TRACE_CODE":
                        notFoundFields += " " + this.vari[0].TRACE_CODE;
                        notFoundFieldsArray.push( "TRACE_CODE" );
                        break;
                    case "HEAT_CODE":
                        notFoundFields += " " + this.vari[0].HEAT_CODE;
                        notFoundFieldsArray.push( "HEAT_CODE" );
                        break;
                    case "WO":
                        notFoundFields += " " + this.vari[0].WORK_ORDER;
                        notFoundFieldsArray.push( "WO" );
                        break;
                    case "REC_NUM":
                        notFoundFields += " " + this.vari[0].RECEIVER_NUMBER;
                        notFoundFieldsArray.push( "REC_NUM" );
                        break;
                    case "PN":
                        notFoundFields += " " + this.vari[0].PART_NUMBER;
                        notFoundFieldsArray.push( "PN" );
                        break;
                }
            }, this );
            if ( notFoundFields.length > 0 ) {
                this.warningMessageYesNo = this.vari[0].FOLLOWING_FIELDS_ARE_NOT_FOUND.replace( "%1%", notFoundFields );
                angular.element( '#warningMessageYesNoModal' ).modal( 'show' );
                this.showFailedCellYellow( notFoundFieldsArray, rowData );
            }
        }
    }

    showFailedCellRed ( invalidFieldArrayList, rowData ) {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rowIndex = dataGrid.getRowIndexByKey( rowData.id );
        getGridInstance( this.tcLowerLevelGridContainer ).selectRows( [ rowData.id ], false );
        for ( let i = 0 ; i < invalidFieldArrayList.length;i++ ) {
            dataGrid.getCellElement( rowIndex, this.fieldMap.get( invalidFieldArrayList[i] ) ).addClass( "tip-red-background" );
        }
    }

    showFailedCellYellow ( notFoundFieldArrayList, rowData ) {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let rowIndex = dataGrid.getRowIndexByKey( rowData.id );
        getGridInstance( this.tcLowerLevelGridContainer ).selectRows( [ rowData.id ], false );
        for ( let i = 0 ; i < notFoundFieldArrayList.length;i++ ) {
            dataGrid.getCellElement( rowIndex, this.fieldMap.get( notFoundFieldArrayList[i] ) ).addClass( "tip-yellow-background" );
        }
    }

    validateLowerLevelRowInputs ( e ) {
        let qryParms = {};
        qryParms.id = e.oldData.id;
        qryParms.partNumber = e.newData.llPartNumber;
        qryParms.serialNumber = e.newData.llSerialNumber;
        qryParms.lotCode = e.newData.lotCode;
        qryParms.dateCode = e.newData.dateCode;
        qryParms.traceCode = e.newData.traceCode;
        qryParms.heatCode = e.newData.heatCode;
        qryParms.workOrder = e.newData.workOrder;
        qryParms.receiverNumber = e.newData.receiverNumber;
        qryParms.businessUnit = this.userData.businessUnit;
        qryParms.masterBusinessUnit = this.userData.masterBusinessUnit;
        qryParms.validateLotCode = e.oldData.validateLotCode;
        qryParms.validateDateCode = e.oldData.validateDateCode;
        qryParms.validateTraceCode = e.oldData.validateTraceCode;
        qryParms.validateHeatCode = e.oldData.validateHeatCode;
        qryParms.validateWorkOrder = e.oldData.validateWorkOrder;
        qryParms.validateReceiverNumber = e.oldData.validateReceiverNumber;
        // qryParms.software
        $log.warn( 'validateLowerLevelRowInputs:qryParms', qryParms );
        let rtn = this.tcDetailService.checkLowerLevelRowInputs( qryParms )
            .then( data => {
                return data;
            } );
        return rtn;
    }

    clickYes () {
        let selectedRowData = this.getSelectedRow();

        if ( this.warningMessageYesNo.includes( this.vari[0].HEAT_CODE ) ) {
            selectedRowData.validateHeatCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].DATE_CODE ) ) {
            selectedRowData.validateDateCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].TRACE_CODE ) ) {
            selectedRowData.validateTraceCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].LOT_CODE ) ) {
            selectedRowData.validateLotCode = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].WORK_ORDER ) ) {
            selectedRowData.validateWorkOrder = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].SERIAL_NUMBER ) ) {
            selectedRowData.validateSerialNumber = false;
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].RECEIVER_NUMBER ) ) {
            selectedRowData.validateReceiverNumber = false;
        }

        gridSaveEditData( this.tcLowerLevelGridContainer );
    }

    clickNo () {
        let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
        let selectedRowData = this.getSelectedRow();

        if ( this.warningMessageYesNo.includes( this.vari[0].HEAT_CODE ) ) {
            selectedRowData.heatCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].DATE_CODE ) ) {
            selectedRowData.dateCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].TRACE_CODE ) ) {
            selectedRowData.traceCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].LOT_CODE ) ) {
            selectedRowData.lotCode = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].WORK_ORDER ) ) {
            selectedRowData.workOrder = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].PART_NUMBER ) ) {
            selectedRowData.llPartNumber = "";
        }
        if ( this.warningMessageYesNo.includes( this.vari[0].RECEIVER_NUMBER ) ) {
            selectedRowData.receiverNumber = "";
        }

        selectedRowData.isModified = true;
        dataGrid.saveEditData();
        dataGrid.refresh();
        // dataGrid.
        // // let rowIndex = dataGrid.getRowIndexByKey();
        // // if(selectedRowData && selectedRowData.length > 0){
        // //     this.tcLowerLevelList[selectedRowData[0].id]
        // // }
    }

    needValidations ( e ) {
        if ( this.snSetupObj.validateConfigAfterChange == "F" ) {
            return false;
        }
        return true;
    }

    checkDoubles ( data ) {
        $log.info( "checkDoubles", data );
        let qryParms = {};
        qryParms.ulsn = data.llUlsn,
        qryParms.partNumber = data.llPartNumber,
        qryParms.serialNumber = data.llSerialNumber,
        // spelling issues, 2 different spellings require this
        qryParms.businessUnit = data.businessUnit || data.businesUnit;
        $log.info( "checkDoubles:qryParms", qryParms );
        let rtn = this.tcDetailService.checkTcLlDups( qryParms )
            .then( data => {
                return data;
            } );
        return rtn;
    }

    //Given the server side database query for duplicates results (dupCheckCount) and the current row data, complete the validation of sn/pn duplicates.
    checkDupCount ( dupCheckCount, rowdata ) {
        let cont = true;
        let dups = this.mapSource._store._array.filter( ( el ) =>{
            return el.llSerialNumber == rowdata.llSerialNumber &&
                    el.llPartNumber == rowdata.llPartNumber;
        } );

        let maxDups = 1;
        if ( dupCheckCount.allowDupLlForAQty == 'T' ) {
            maxDups = dupCheckCount.allowDupLlForQty;
        }
        if ( ( this.snSetupObj.allowDupLl == "F" && dups > 1 ) || dups.length + dupCheckCount.duplicateCount > maxDups ) {
            this.warningMessage = '';
            if ( dupCheckCount.ulSerialNumber || dupCheckCount.ulPartNumber ) {
                this.warningMessage = "This serial number / part number already exists in the configuration identified by: Serial number: ".concat( dupCheckCount.ulSerialNumber ).concat( " Part number: " ).concat( dupCheckCount.ulPartNumber ).concat( " Revision: " ).concat( dupCheckCount.ulRev )
                    .concat( ".  \n" );
            }
            if ( this.snSetupObj.allowDupLl != "F" ) {
                this.warningMessage = this.warningMessage.concat( "This serial number " ).concat( rowdata.llSerialNumber ).concat( " / part number " ).concat( rowdata.llPartNumber )
                    .concat( " combination exceeded the maximum allowed of " ).concat( maxDups ).concat( ".  \n" );
            }
            this.warningMessage = this.warningMessage.concat( "Please re-enter the correct data on the selected row." );

            let grid = getGridInstance( this.tcLowerLevelGridContainer );
            let key = grid.keyOf( rowdata );
            /** Clear the duplicate row so the user can re-enter */
            grid.selectRows( key, false );
            let rowDataToClear = grid.getSelectedRowsData()[0];
            if ( rowDataToClear ) {
                if ( rowDataToClear.llSerialNumber && rowDataToClear.llSerialNumber !== "" ) {
                    rowDataToClear.llSerialNumber = "";
                }
                if ( rowDataToClear.heatCode && rowDataToClear.heatCode !== "" ) {
                    rowDataToClear.heatCode = "";
                }
                if ( rowDataToClear.lotCode && rowDataToClear.lotCode !== "" ) {
                    rowDataToClear.lotCode = "";
                }
                if ( rowDataToClear.traceCode && rowDataToClear.traceCode !== "" ) {
                    rowDataToClear.traceCode = "";
                }
                if ( rowDataToClear.dateCode && rowDataToClear.dateCode !== "" ) {
                    rowDataToClear.dateCode = "";
                }
                $log.info( 'rowDataToClear', rowDataToClear );
                rowDataToClear.isModified = true;
                grid.saveEditData();
                grid.refresh();
            }
            angular.element( '#warningMessageTcDetail' ).modal( 'show' );

            // this.curEditRow = key;
            cont = false;
        }
        return cont;
    }

    updateLowerLevelCommentsText () {
        $log.info( 'updateTaskPlanText ' );
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.isModified = true;
            row.isLowerLevelTextRevised = true;
            row.llcustText = this.lowerLevelComments;
        }
    }

    saveLowerLevelAttachments ( attachmentGrp ) {
        $log.info( 'updateTaskPlanText ' );
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.isModified = true;
            row.attachmentGrp = attachmentGrp;
        }
    }

    updateUpperLevelCommentsText () {
        $log.info( 'updateUpperLevelCommentsText' );
        let ulcomm =  this.upperLevelComments;
        this.snUpperLevel.upperLevelComments=this.upperLevelComments;
        this.isUpperLevelCommentsChange = true;
        console.log(this.snUpperLevel);
      
    }
    saveUpperLevelAttachments ( attachmentGrp ) {
        this.snUpperLevel.attachmentGrp = attachmentGrp;
        //Need to save this.snUpperLevel in order to save attachment
    }

    clickApplyChanges () {
        this.commitRowChangesForValidate();
        this.validateChanges().then( result =>{ //mob 7/15/16 #32909
            if ( result ) {
                if ( !this.massDataEntry ) {
                    $log.info( "clickApplyChanges" );
                    this.tcOldLowerLevelList = this.tcLowerLevelList.slice( 0 );
                    this.tcModifiedLowerLevelList = [];
                    for ( let row of this.tcLowerLevelList ) {
                        this.tcModifiedLowerLevelList.push( this.convertRow( row, row.isDeleted, row.isModified, row.isInserted ) );
                    }
                }
                this.apply();
            }
        } );
        // else{
        //      this.warningMessage = "An error occured while saving changes.";
        //      angular.element('#warningMess').modal('show');
        // }
    }

    commitRowChangesForValidate () {
        this.skipDupRowValidation = true; //Skip duplicate sn/pn check on row change.
        getGridInstance( this.tcLowerLevelGridContainer ).saveEditData().then( ()=>{
            this.skipDupRowValidation = false;
        } );
    }

    validateChanges ( validateAll ) {
        var deferred = this.$q.defer(); //mob 7/15/16 #32909

        this.waitForAutoPopulatedData = () =>{
            if ( this.isPopulating ) {
                setTimeout( this.waitForAutoPopulatedData, 500 );
            } else {
                let cont = true;
                //check if TraceBy match given info
                cont = true;
                if ( cont && ( validateAll ) ) { //|| this.isUlTextRevised || this.isUlAttachmentRevised)){
                    cont = this.matchSnPartNumFromLlToUl();
                }
                if ( cont ) {
                    let rows = [];
                    this.mapSource._store._array.forEach( function ( element ) {
                        if ( element.isInserted || element.isModified || validateAll ) {
                            rows.push( element );
                        }
                    }, this );
                    //JPC 7/29/16 ID#32909 call server(rows)  validateLowerLevel() Pass down the rows that need to be validated.
                    let qryParms = { "lowerConfigurationList": rows };
                    qryParms = this.mergeWithCommonData( qryParms );
                    this.tcDetailService.validateLowerLevel( qryParms ).then( result =>{
                        $log.info( "validateLowerLevel", result );
                        if ( result.lowerLevelRowValidationResponseDTO && result.lowerLevelRowValidationResponseDTO.isValid == false ) {
                            cont = false;
                            let dataGrid = getGridInstance( this.tcLowerLevelGridContainer );
                            let errors = JSON.parse( result.lowerLevelRowValidationResponseDTO.invalidFieldMessage );
                            let warning = JSON.parse( result.lowerLevelRowValidationResponseDTO.notFoundFieldMessage );
                            let inValidSnPnCombination = JSON.parse( result.lowerLevelRowValidationResponseDTO.notValidSnPnCombination );
                            let rowIndex = dataGrid.getRowIndexByKey( result.lowerLevelRowValidationResponseDTO.id );
                            let failedRow = this.tcLowerLevelList[rowIndex];
                            this.handleErrorAndWarnings( errors, warning, inValidSnPnCombination, null, failedRow );
                        } else {
                            if ( result.llCheckRows ) {
                                result.llCheckRows.forEach( row =>{
                                    cont = this.checkDupCount( row.ulLlDupCheckResponseDTO, row.lowerConfigurationRecord );
                                } );
                            }
                        }

                        if ( cont && ( result.message ) && ( result.messageType == "ERROR" ) ) {
                            cont = false;
                            this.warningMessage = "Cannot Complete this Configuration: " + result.message;
                            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        }

                        deferred.resolve( cont );
                    } );
                } else {
                    deferred.resolve( cont );
                }
            }
        };
        this.waitForAutoPopulatedData();
        return deferred.promise;
    }

    matchSnPartNumFromLlToUl () {
        // $log.info('matchSnPartNumFromLlToUl',  this.store);
        let found = false;
        let itemFound = {};
        this.mapSource._array.forEach( function ( element ) {
            if ( this.snUpperLevel.ulSerialNumber == element.llSerialNumber && this.snUpperLevel.ulPartNumber == element.llPartNumber ) {
                found = true;
                itemFound = element;
            }
        }, this );
        if ( found ) {
            this.warningMessage = "You cannot have the upper level serial number and part number as a lower level serial number and part number.";
            //    this.successCheck = "F";
            getGridInstance( this.tcLowerLevelGridContainer ).selectRows( itemFound.id, false );
            angular.element( '#warningMess' ).modal( 'show' );
        }
        return !found;
    }

    //Merge in the work order, business unit and master business unit.
    mergeWithCommonData ( data ) {
        return angular.merge( {}, this.userData, data );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default TcDetailController;
