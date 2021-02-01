// LINT_TAG CB650B5B32F5EC261355499969C7339D6CBCDB6C8DD898777EE01520A62D09B6
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class ItemMasterControl extends ItemMasterController {
    constructor ( itemMasterControlService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'itemMasterControl', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterControlService = itemMasterControlService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterControl tip:logout" );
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
            self.currentRecord = {};
            self.loadDataOnScreen();
        } );

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.currentRecord = {};
            self.loadDataOnScreen();
        } );

        this.itemMasterControlListGridContainer = this.enums.ITEM_MASTER_CONTROL_LIST_GRID_CONTAINER;
        this.itemMasterControlListGenericName = this.enums.ITEM_MASTER_CONTROL_LIST_GENERIC_NAME;
        this.itemMasterControlList = [];

        this.itemMasterControlAuditListGridContainer = this.enums.ITEM_MASTER_CONTROL_AUDIT_LIST_GRID_CONTAINER;
        this.itemMasterControlAuditListGenericName = this.enums.ITEM_MASTER_CONTROL_AUDIT_LIST_GENERIC_NAME;
        this.itemMasterControlAuditList = [];

        if ( this.vari ) {
            this.itemMasterControlListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.itemMasterControlListGridConfig = self.listGetGridConfig( self );
            } );
        }

        // this.itemmasterdomain.createNewDisable = false
        // this.itemmasterdomain.deleteDisable = false

        // this.isDataModified = false
        this.initAttachmentBars();
        this.loadDataOnScreen();
        this.currentRecord = {};
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        if (this.itemMasterRecord) {
            this.itemMasterHoldListData();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    itemMasterHoldListData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.itemMasterRecord.partNumber
        };
        this.itemMasterControlService.getItemMasterHoldList(params).then( data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else {
                this.itemMasterControlList = data.gItemMasterHoldList ? data.gItemMasterHoldList : [];
            }
        });
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord ? false : true;
        if ( this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
    }

    initAttachmentBars () {
        this.itemHoldAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.itemHoldAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.itemHoldAuditAttachSettings );
        this.setupAttachBars( this.itemHoldAttachSettings );
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getItemMasterControlListGridColumns( this.vari[0], false );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.itemMasterControlListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            } else {
                if (this.itemMasterControlAuditList.length && this.itemMasterControlAuditList.length && this.itemMasterControlAuditList) {
                    let index = this.itemMasterControlAuditList.indexOf(this.currentRecord);
                    if (index == -1) {
                        e.component.selectRowsByIndexes( 0 );
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.loadMemoText(e.currentSelectedRowKeys);
            if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                this.currentRecord = e.currentSelectedRowKeys[0];
                this.itemHoldAttachSettings.attachmentGrp = this.currentRecord.attachGrpReason;
            }
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e) && this.userData.businessUnit == this.itemMasterRecord.businessUnit) {
                this.openCurrentRecordModal(e.data, this.isScreenReadOnly);
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.itemMasterControlListGridContainer, self.itemMasterControlListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.itemMasterControlListGridContainer, self.itemMasterControlListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.itemMasterControlList );
        };
        return gridConfig;
    }

    loadMemoText (currentSelectedRowKeys) {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            let memoRequestDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         currentSelectedRowKeys[0].reasonForHoldMtsn,
                "businessUnit": currentSelectedRowKeys[0].businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        this.reasonForHold = data.data.memoHtml;
                    } );
            } else {
                this.reasonForHold = "";
            }
        } else {
            this.reasonForHold = "";
        }
    }

    getItemMasterControlListGridColumns(lang, isFromAudit) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'holdsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,
            },
            {
                "alignment":          'center',
                "dataField":          'partIsOnHold',
                "caption":            lang.PART_IS_ON_HOLD,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.partIsOnHold == 'T' || data.partIsOnHold == true ) ? true : false;
                    return cellvalue;
                },
                "visible": !isFromAudit
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'whoHeld',
                "caption":   lang.HELD_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateHeld',
                "caption":   lang.DATE_HELD,
                "dataType":  "date"
            },
            {
                "alignment": 'center',
                "dataField": 'whoReleased',
                "caption":   lang.RELEASED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateReleased',
                "caption":   lang.DATE_RELEASED,
                "dataType":  "date"
            },
        ];
        return columns;
    }

    listGetAuditGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getItemMasterControlListGridColumns( this.vari[0], true );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.itemMasterControlAuditListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.loadAuditMemoText(e.currentSelectedRowKeys);
            this.currentAuditRecord = {};
            if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                this.currentAuditRecord = e.currentSelectedRowKeys[0];
                this.itemHoldAuditAttachSettings.attachmentGrp = this.currentAuditRecord.attachGrpReason;
            }
            this.formatDates(this.currentAuditRecord);
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.itemMasterControlAuditListGridContainer, self.itemMasterControlAuditListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.itemMasterControlAuditListGridContainer, self.itemMasterControlAuditListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.itemMasterControlAuditList );
        };
        return gridConfig;
    }

    loadAuditMemoText (currentSelectedRowKeys) {
        if (currentSelectedRowKeys && currentSelectedRowKeys[0]) {
            let memoRequestDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         currentSelectedRowKeys[0].reasonForHoldMtsn,
                "businessUnit": currentSelectedRowKeys[0].businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        this.reasonForHoldAudit = data.data.memoHtml;
                    } );
            } else {
                this.reasonForHoldAudit = "";
            }
        } else {
            this.reasonForHoldAudit = "";
        }
    }

    openAuditTrail() {
        this.itemMasterControlAuditList = [];

        if (this.currentRecord && this.currentRecord.holdsn > 0) {
            this.currentAuditRecord = {};
            let params = {
                "holdsn":       this.currentRecord.holdsn,
                "businessUnit": this.currentRecord.businessUnit,
            };
            this.itemMasterControlService.getItemMasterAuditTrail(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#warningMess").modal("show");
                } else {
                    this.itemMasterControlAuditList = data.gItemMasterHoldAuditList ? data.gItemMasterHoldAuditList : [];
                    angular.element("#itemMasterControlAuditModal").modal("show");
                    this.itemMasterControlAuditListGridConfig = this.listGetAuditGridConfig( this );
                }
            });
        }
    }

    formatDates(record) {
        this.dateModified = (record && record.dateModified)  ? this.dateToFrmtDateDetailed(record.dateModified) : null;
        this.dateHeld = (record && record.dateHeld)  ? this.dateToFrmtDateDetailed(record.dateHeld) : null;
        this.dateReleased = (record && record.dateReleased)  ?  this.dateToFrmtDateDetailed(record.dateReleased) : null;
    }

    // viewInfoDrilldown ( value, caption, type ) {
    //     //caption is the title for said drilldown
    //     if ( !this.isNullOrEmpty( value ) && type != null ) {
    //         let userData = this.dataService.getUser().getUserData();
    //         let params = {
    //             "drilldownValue": value,
    //             "businessUnit":   userData.businessUnit,
    //             "drilldownType":  type
    //         };
    //         showInfoDrilldown( this, caption, params );
    //     }
    // }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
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
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    getEditorConfigForReason() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;

        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.reasonForHold',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForReasonAudit() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;

        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.reasonForHoldAudit',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ItemMasterControl;
