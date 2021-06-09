// LINT_TAG EAC395DD3091C4626F34DE4A95CD7CCF6DE73E40C4AEDA9807F11A248A5E1E2E
'use strict';
import $log from 'hlog';
import CauseCodeController from '../causeCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, gridDoubleClick } from './../../../grid/grid.controller';

class CauseCodeListController extends CauseCodeController {
    constructor(causeCodeListService, dataService, $state, causecodedomain, $stateParams, $q, $scope, $location, $timeout, causecodeservice, messageDialogBoxService) {
        super(causeCodeListService, dataService, $state, causecodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.causeCodeListService = causeCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.causeCodeService = causecodeservice;
        this.domain = causecodedomain;
        this.gridListGenericName = this.enums.MD_CAUSE_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.MD_CAUSE_CODE_LIST_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs(this);
        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.createMapSource();
            self.updateGridRow();
        } );

        this.activate();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.mapSourceGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.mapSourceGridData[0];
                    }
                    self.domain.currentRecordIndex = self.domain.mapSourceGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSourceGridData = self.domain.mapSource.store()._array.slice();
                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.mapSourceGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.mapSourceGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.mapSourceGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.mapSourceGridData.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.mapSourceGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.mapSourceGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   lang.CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeLongDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'chargeV',
                "caption":            lang.CHARGE_SUPPLIER_WITH_FAILURE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.chargeV == 'T' || data.chargeV == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'preventClosureIfUsed',
                "caption":   lang.PREVENT_CLOSURE_OF_AN_NC_IF_CAUSE_CODE_IS_USED,
                "width":     150
            },
            {
                "alignment":          'center',
                "dataField":          'allowPortalView',
                "caption":            lang.ALLOW_CA_NC_CH_RECORD_TO_BE_VIEWABLE_FROM_PORTAL,
                "width":              215,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowPortalView == 'T' || data.allowPortalView == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'ncTrace',
                "caption":            lang.APPLIES_TO_NC,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.ncTrace == 'T' || data.ncTrace == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'caTrace',
                "caption":            lang.APPLIES_TO_CA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.caTrace == 'T' || data.caTrace == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'ncTraceCauseScr',
                "caption":            lang.APPLIES_TO_NC_CAUSE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.ncTraceCauseScr == 'T' || data.ncTraceCauseScr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'chTrace',
                "caption":            lang.APPLIES_TO_CH,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.chTrace == 'T' || data.chTrace == true) ? true : false;
                    return cellvalue;
                },
            },
            // {
            //     "alignment":          'center',
            //     "dataField":          'appliesToSpr',
            //     "caption":            lang.APPLIES_TO_SPR,
            //     "calculateCellValue": function (data) {
            //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
            //         return cellvalue;
            //     },
            // },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang.APPLIES_TO_FRACAS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetSkipLot',
                "caption":            lang.RESET_SKIP_LOT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.resetSkipLot == 'T' || data.resetSkipLot == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSampling',
                "caption":            lang.APPLIES_TO_AUTO_SAMPLING,
                "width":              185,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSampling == 'T' || data.appliesToSampling == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateSkipLotWca',
                "caption":            lang.WCA_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateSkipLotWca == 'T' || data.updateSkipLotWca == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateSkipLotWcl',
                "caption":            lang.WCL_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateSkipLotWcl == 'T' || data.updateSkipLotWcl == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateSkipLotCls',
                "caption":            lang.CLS_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateSkipLotCls == 'T' || data.updateSkipLotCls == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }
}

export default CauseCodeListController;
