// LINT_TAG E85F6D2BD50D909BB4BF9CD2788D1ADC09800804A17456A7F5823C5067F0BEB5
'use strict';
import $log from 'hlog';
import IndustrialSecurityClassificationController from '../industrialSecurityClassification.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class IndustrialSecurityClassificationListController extends IndustrialSecurityClassificationController {
    constructor(industrialSecurityClassificationListService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, $location, $timeout, industrialsecurityclassificationservice) {
        super(industrialSecurityClassificationListService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.industrialSecurityClassificationListService = industrialSecurityClassificationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.industrialSecurityClassificationService = industrialsecurityclassificationservice;
        this.domain = industrialsecurityclassificationdomain;

        this.gridListContainer = this.enums.ASSET_CATEGORY_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_CATEGORY_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.domain.firstLoad = true;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );

        this.domain.createMapSource();
        if (!this.domain.gridSettings) {
            this.domain.gridSettings = {};
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.domain.originalGridData && self.domain.originalGridData.length > 0) {
                if (self.domain.firstLoad) {
                    self.domain.firstLoad = false;
                    if (self.domain.gridSettings) {
                        e.component.state(self.domain.gridSettings);
                    }
                    self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                    let keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && (self.domain.currentSelectedRecord == null || Object.keys(self.domain.currentSelectedRecord).length === 0) ) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.currentSelectedRecord = angular.copy(self.domain.originalGridDataResults[0]);
                    } else  {
                        self.domain.currentRecordIndex = self.domain.originalGridDataResults.findIndex(row => self.domain.currentSelectedRecord && row.industrialSecClass == self.domain.currentSelectedRecord.industrialSecClass && row.businessUnit == self.domain.currentSelectedRecord.businessUnit);
                    }

                    self.changeSelectedRow();
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.originalGridDataResults = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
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
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.gridSettings.selectedRowKeys = e.selectedRowsData;
                self.domain.currentSelectedRecord = angular.copy(e.selectedRowsData[0]);
                this.domain.currentRecordIndex = this.domain.originalGridDataResults.findIndex(row => row.industrialSecClass == e.selectedRowsData[0].industrialSecClass && row.businessUnit == e.selectedRowsData[0].businessUnit);
            } else {
                self.clearGridSelection();
            }
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.findIndex(row => row.industrialSecClass == e.data.industrialSecClass && row.businessUnit == e.data.businessUnit);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'industrialSecClass',
                "caption":   lang.INDUSTRIAL_SECURITY_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'industrialSecClassDesc',
                "caption":   lang.DESCRIPTION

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
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT

            },
        ];
        return columns;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        setTimeout(()=> {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        }, 300);
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.findIndex(row => this.domain.currentSelectedRecord && row.industrialSecClass == this.domain.currentSelectedRecord.industrialSecClass && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.originalGridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = angular.copy(this.domain.originalGridDataResults[0]);
            } else {
                this.clearGridSelection();
            }
        }

        this.changeSelectedRow();
    }
}

export default IndustrialSecurityClassificationListController;
