// LINT_TAG 469CD1DDCF9DD59CBFFEA99C79CD2A0AA3D952F4D91506BD3FEEDB176F060540
'use strict';
import $log from 'hlog';
import DispositionCodeController from '../dispositionCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class DispositionCodeListController extends DispositionCodeController {
    constructor(dispositionCodeListService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope, $location, $timeout, dispositioncodeservice) {
        super(dispositionCodeListService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dispositionCodeListService = dispositionCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dispositionCodeService = dispositioncodeservice;
        this.domain = dispositioncodedomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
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
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'disCode',
                "caption":   lang.DISPOSITION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'disLongDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpDisCode',
                "caption":   lang.MRP_DISPOSITION_CODE,
            },
            {
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            lang.FORCE_FAILURE_CHAIN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forcePopupComplete',
                "caption":            lang.FORCE_POPUP_COMPLETE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forcePopupComplete == 'T' || data.forcePopupComplete == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'promptForConfigUpdate',
                "caption":            lang.PROMPT_USER_FOR_TRACEABLE_CONFIGURATION_UPDATE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.promptForConfigUpdate == 'T' || data.promptForConfigUpdate == true) ? true : false;
                    return cellvalue;
                },
                "dataType": 'date'
            },
            {
                "alignment":          'center',
                "dataField":          'deviceHistoryCheck',
                "caption":            lang.DEVICE_HISTORY_EXCEPTION_CHECKING,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.deviceHistoryCheck == 'T' || data.deviceHistoryCheck == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForRework',
                "caption":            lang.USED_FOR_QUALIFYING_EXCESSIVE_REWORK,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForRework == 'T' || data.useForRework == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'markNoNaAppr',
                "caption":            lang.DO_NOT_ALLOW_NC_APPROVAL_TO_BE_MARKED_NA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.markNoNaAppr == 'T' || data.markNoNaAppr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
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

export default DispositionCodeListController;
