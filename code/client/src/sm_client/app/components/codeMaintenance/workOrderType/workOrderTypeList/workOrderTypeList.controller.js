// LINT_TAG 2B2BAC135D5CB584579083C2B97B09A0A408CFDA40E7B0B561B5875D786CB2E1
'use strict';
import $log from 'hlog';
import WorkOrderTypeController from '../workOrderType.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring, getToolBarConfig } from './../../../grid/grid.controller';

class WorkOrderTypeListController extends WorkOrderTypeController {
    constructor(workOrderTypeListService, dataService, $state, workordertypedomain, $stateParams, $q, $scope, $location, $timeout, workordertypeservice) {
        super(workOrderTypeListService, dataService, $state, workordertypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workOrderTypeListService = workOrderTypeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workOrderTypeService = workordertypeservice;
        this.domain = workordertypedomain;

        this.gridListContainer = this.enums.WORK_ORDER_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.WORK_ORDER_TYPE_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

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
        gridConfig.editing = {
            "mode": 'row'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridContainerGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridContainerGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderTypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'autoAssignSerialNumbers',
                "caption":            lang.AUTO_ASSIGN_SERIAL_NUMBERS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoAssignSerialNumbers == 'T' || data.autoAssignSerialNumbers == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'suppressAutoCreateTc',
                "caption":            lang.SUPPRESS_AUTO_CREATION_OF_TRACEABLE_CONFIGURATIONS_FOR_THIS_WO_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.suppressAutoCreateTc == 'T' || data.suppressAutoCreateTc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateUidOnReassign',
                "caption":            lang.UPDATE_UID_ON_REASSIGN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateUidOnReassign == 'T' || data.updateUidOnReassign == true) ? true : false;
                    return cellvalue;
                },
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

export default WorkOrderTypeListController;
