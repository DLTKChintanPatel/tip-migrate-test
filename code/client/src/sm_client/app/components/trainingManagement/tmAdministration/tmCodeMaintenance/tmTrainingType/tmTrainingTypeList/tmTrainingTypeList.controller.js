// LINT_TAG 9134B8391B00B4D406FE7E6CA5BEAB40A02D76E52AFD3F06B4D9C81D7A401D87
'use strict';
import $log from 'hlog';
import TmTrainingTypeController from '../tmTrainingType.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../../grid/grid.controller';

class TmTrainingTypeListController extends TmTrainingTypeController {
    constructor(tmTrainingTypeListService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, $location, $timeout, tmtrainingtypeservice, messageDialogBoxService) {
        super(tmTrainingTypeListService, dataService, $state, tmtrainingtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmTrainingTypeListService = tmTrainingTypeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmTrainingTypeService = tmtrainingtypeservice;
        this.domain = tmtrainingtypedomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false,
            "pageSize": 8
        });

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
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
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            let dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    dataGrid.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.domain.currentSelectedRecord);
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                }
            }
            let filter = dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            if (self.mapSource) {
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.originalGridData = self.mapSource.store()._array.slice();
                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            self.domain.deselectAll = true;
                            dataGrid.deselectAll();
                            self.domain.originalGridData = items;

                            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                            if (self.domain.currentRecordIndex < 0) {
                                self.domain.currentRecordIndex = 0;
                            }
                            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.currentRecordIndex];
                            self.updateGridRow();
                            self.domain.deselectAll = false;
                        });
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!this.domain.deselectAll) {
                superOnRowScroll(e);
                self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
                self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
            }
            this.domain.deselectAll = false;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
                self.domain.currentSelectedRecord = e.data;
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   lang.TRAINING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeDesc',
                "caption":   lang.DESCRIPTION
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
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
}

export default TmTrainingTypeListController;
