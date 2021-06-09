// LINT_TAG D3DE09514B5FDDE4946DF0ACF1CDCB87069B250FAF0F9BB4AFBCB1E302F89832
'use strict';
import $log from 'hlog';
import DefectCodeController from '../defectCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, gridDoubleClick } from './../../../grid/grid.controller';

class DefectCodeListController extends DefectCodeController {
    constructor(defectCodeListService, dataService, $state, defectcodedomain, $stateParams, $q, $scope, $location, $timeout, defectcodeservice, messageDialogBoxService) {
        super(defectCodeListService, dataService, $state, defectcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defectCodeListService = defectCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.defectCodeService = defectcodeservice;
        this.domain = defectcodedomain;
        this.gridListGenericName = this.enums.MD_DEFECT_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.MD_DEFECT_CODE_LIST_GRID_CONTAINER;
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
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defLongDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
            },
            // {
            //     "alignment":          'center',
            //     "dataField":          'appliesToSpr',
            //     "caption":            lang.APPLIES_TO_SPR,
            //     "dataType":           'boolean',
            //     "calculateCellValue": function (data) {
            //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
            //         return cellvalue;
            //     },
            // },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            lang.APPLIES_TO_CH,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'excludeFromDpm',
                "caption":            lang.EXCLUDE_THIS_DEFECT_FROM_CALCULATIONS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.excludeFromDpm == 'T' || data.excludeFromDpm == true) ? true : false;
                    return cellvalue;
                },
                "width": 168,
            },
            {
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            lang.FORCE_CREATION_OF_FAILURE_CHAIN_TRANSACTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
                "width": 183,
            },
            {
                "alignment":          'center',
                "dataField":          'forceNcCreation',
                "caption":            lang.FORCE_NC_CREATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceNcCreation == 'T' || data.forceNcCreation == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForExcessiveDelidding',
                "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_DELIDDING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForExcessiveDelidding == 'T' || data.useForExcessiveDelidding == true) ? true : false;
                    return cellvalue;
                },
                "width": 227,
            },
            {
                "alignment":          'center',
                "dataField":          'useForEscessiveRework',
                "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_REWORK,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForEscessiveRework == 'T' || data.useForEscessiveRework == true) ? true : false;
                    return cellvalue;
                },
                "width": 228,
            },
            {
                "alignment":          'center',
                "dataField":          'forceCompDetails',
                "caption":            lang.FORCE_ENTRY_OF_COMPONENT_PARTS_FOR_DEFECTS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceCompDetails == 'T' || data.forceCompDetails == true) ? true : false;
                    return cellvalue;
                },
                "width": 308,
            },
            {
                "alignment":          'center',
                "dataField":          'componentDefect',
                "caption":            lang.COMPONENT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.componentDefect == 'T' || data.componentDefect == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'assembly',
                "caption":            lang.ASSEMBLY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.assembly == 'T' || data.assembly == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'operErrorDefect',
                "caption":            lang.OPERATOR,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.operErrorDefect == 'T' || data.operErrorDefect == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
}

export default DefectCodeListController;
