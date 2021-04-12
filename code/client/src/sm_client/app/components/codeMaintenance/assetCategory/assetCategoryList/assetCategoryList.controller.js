// LINT_TAG F5471087019D463D29B8E2D04384CBD1A848D7F05318EA23BEB412C810F78906
'use strict';
import $log from 'hlog';
import AssetCategoryController from '../assetCategory.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class AssetCategoryListController extends AssetCategoryController {
    constructor(assetCategoryListService, dataService, $state, assetcategorydomain, $stateParams, $q, $scope, $location, $timeout, assetcategoryservice) {
        super(assetCategoryListService, dataService, $state, assetcategorydomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetCategoryListService = assetCategoryListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetCategoryService = assetcategoryservice;
        this.domain = assetcategorydomain;

        this.gridListContainer = this.enums.ASSET_CATEGORY_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_CATEGORY_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                }

                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRowsByIndexes(self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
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
                "dataField": 'category',
                "caption":   lang.ASSET_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'categoryDesc',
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

            }
        ];
        return columns;
    }
}

export default AssetCategoryListController;
