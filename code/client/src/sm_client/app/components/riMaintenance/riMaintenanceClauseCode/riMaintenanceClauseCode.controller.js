// LINT_TAG 922140AEF4D52E83B7F28CFE62ED36C57861E3FFDDDDD9E038AAD28B49FBC4DD
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

class RiMaintenanceClauseCodeController extends RiMaintenanceController {
    constructor(riMaintenanceClauseCodeService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService) {
        super("riMaintenanceClauseCode", riMaintenanceClauseCodeService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.riMaintenanceClauseCodeService = riMaintenanceClauseCodeService;
        this.riMaintenanceService = riMaintenanceService;
        this.$location = $location;
        this.domain = riMaintenanceDomain;
        this.warningMessage = "";
        this.firstLoad = false;
        this.qyeryButton = false;
        this.riMaintenanceClauseCodeListGridContainer = this.enums.RI_MAINTENANCE_CLAUSE_CODE_LIST_GRID_CONTAINER;
        this.riMaintenanceClauseCodeListGenericName = this.enums.RI_MAINTENANCE_CLAUSE_CODE_LIST_GENERIC_NAME;
        this.riMaintenanceClauseCodeListData = [];
        //this.gridConfig = this.getGridConfig();
        this.new = false;
        this.selectedKey = null;
        this.clauseCode = null;
        this.gcommCodeToClauseRelPk = 0;
        this.clickOkAction = null;

        this.createMapSource();

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on('RI_MAINTENANCE_RECORD_CHANGED', (event, arg) => {
            this.loadRiMaintenanceClauseCodeList();
        });
    }

    createMapSource () {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riMaintenanceClauseCodeListData,
            "paginate": false
        });
    }

    loadData () {
        this.clauseCodeAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.clauseCodeAttachmentSettings ];
        this.loadRiMaintenanceClauseCodeList();
        this.riMaintenanceClauseCodeListGridConfig = this.riMaintenanceClauseCodeSetGridConfig( this );
    }

    riMaintenanceClauseCodeSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getRiMaintenanceClauseCodeGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riMaintenanceClauseCodeListGridContainer);

            if (this.riMaintenanceClauseCodeListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.currentSelectedClauseCode;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    this.riMaintenanceClauseCodeData = e.component.getSelectedRowsData()[0];
                    if (this.riMaintenanceClauseCodeData) {
                        this.currentSelectedClauseCode = this.riMaintenanceClauseCodeData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.currentClauseCodeGridResults = this.mapSource.store()._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done((items) => {
                            $log.info('My filtered datasource', items);
                            this.currentClauseCodeGridResults = items;
                            if (!this.firstLoad) {
                                this.setClauseCode(this.currentClauseCodeGridResults[0]);
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setClauseCode(e.data);
                this.currentClauseCodeIndex = e.rowIndex;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowKeys.length > 0) {
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                    this.loadComment(keyData);
                });
            } else {
                this.clauseCodeCommentsModel = "";
                this.clauseCodeAttachmentSettings.attachmentGrp = 0;
                this.setupAttachBars(this.clauseCodeAttachmentSettings);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.riMaintenanceClauseCodeListGridContainer, self.riMaintenanceClauseCodeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riMaintenanceClauseCodeListGridContainer, self.riMaintenanceClauseCodeListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riMaintenanceClauseCodeListGridContainer);
        dataGrid.selectRows(this.currentSelectedClauseCode, false);
    }

    allowFirst() {
        return this.currentClauseCodeIndex != 0 && this.riMaintenanceClauseCodeListData.length;
    }

    allowPrev() {
        return this.currentClauseCodeIndex != 0 && this.riMaintenanceClauseCodeListData.length;
    }

    allowNext() {
        return this.currentClauseCodeIndex != this.riMaintenanceClauseCodeListData.length - 1 && this.riMaintenanceClauseCodeListData.length;
    }

    allowLast() {
        return this.currentClauseCodeIndex != this.riMaintenanceClauseCodeListData.length - 1 && this.riMaintenanceClauseCodeListData.length;
    }

    prevRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1 && this.currentClauseCodeIndex > 0) {
            this.currentClauseCodeIndex--;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    nextRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1 && this.currentClauseCodeIndex < this.currentClauseCodeGridResults.length - 1) {
            this.currentClauseCodeIndex++;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    firstRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1) {
            this.currentClauseCodeIndex = 0;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    lastRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1) {
            this.currentClauseCodeIndex = this.currentClauseCodeGridResults.length - 1;
            this.setClauseCode(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    setClauseCode(record) {
        this.currentSelectedClauseCode = record;
        if (record) {
            this.loadComment(record);
            this.changeSelectedRow();
        } else {
            this.clauseCodeCommentsModel = "";
            this.clauseCodeAttachmentSettings.attachmentGrp = 0;
            this.setupAttachBars(this.clauseCodeAttachmentSettings);
        }
    }

    loadComment(keyData) {
        let memoRequestDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         keyData.clauseMtsn,
            "businessUnit": keyData.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.dataService.getMemo(memoRequestDto)
                .then(data => {
                    this.clauseCodeCommentsModel = data.data.memoHtml;
                });
        } else {
            this.clauseCodeCommentsModel = "";
        }
        this.clauseCodeAttachmentSettings.attachmentGrp = keyData.attachmentGrp;
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
    }

    loadRiMaintenanceClauseCodeList () {
        if ( this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.commRefNum ) {
            let params = {
                "commRefNum":   this.domain.modifiedRiIdentRec.riRecord.commRefNum,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            };
            this.listRiMaintenanceClauseCodes( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#riMaintenanceClauseCodeWarningModal" ).modal( "show" );
                } else {
                    this.currentClauseCodeIndex = 0;
                    if ( data.relationList ) {
                        this.riMaintenanceClauseCodeListData = data.relationList;
                        this.createMapSource();
                        this.setClauseCode(this.riMaintenanceClauseCodeListData[0]);
                    } else {
                        this.riMaintenanceClauseCodeListData = [];
                        this.createMapSource();
                        this.setClauseCode(null);
                    }
                    this.originalClauseCodeData = angular.copy( this.riMaintenanceClauseCodeListData );
                    getGridInstance(this.riMaintenanceClauseCodeListGridContainer).refresh();
                }
            } );
        }
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    listRiMaintenanceClauseCodes(params) {
        return this.dataService.listCommodityCodeClauseCodeRelations(params).then(result => result.data);
    }

    getRiMaintenanceClauseCodeGridColumns(lang) {
        let columns = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'clauseCode',
                "caption":      lang.CLAUSE_ID
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'clauseDesc',
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.clauseCodeCommentsModel',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default RiMaintenanceClauseCodeController;
