// LINT_TAG 1FF3BBAB7C3712A9B34091950F0131B16D81675EBA6B11D595A0ECE12794DFC8
'use strict';
import $log from 'hlog';
import ProcessCodeController from '../processCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from './../../../grid/grid.controller';

class ProcessCodeListController extends ProcessCodeController {
    constructor(processCodeListService, dataService, $state, processcodedomain, $stateParams, $q, $scope, $location, $timeout, processcodeservice, messageDialogBoxService) {
        super(processCodeListService, dataService, $state, processcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.processCodeListService = processCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.processCodeService = processcodeservice;
        this.domain = processcodedomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.processCodeListGridData = [];
        if (this.domain.originalGridData) {
            this.processCodeListGridData = this.domain.originalGridData;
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
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'processSpec',
                "caption":   lang.PROCESS_SPEC
            },
            {
                "alignment": 'center',
                "dataField": 'processSRev',
                "caption":   lang.PROCESS_SREV
            },
            {
                "alignment": 'center',
                "dataField": 'processCategory',
                "caption":   lang.PROCESS_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'processIntS',
                "caption":   lang.PROCESS_INT_S
            },
            {
                "alignment": 'center',
                "dataField": 'processIntSRev',
                "caption":   lang.PROCESS_INT_S_REV
            },
            {
                "alignment": 'center',
                "dataField": 'customerApproval',
                "caption":   lang.CUSTOMER_APPROVAL_VERIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'specialProcess',
                "caption":   lang.SPECIAL_PROCESS_SUPPLIER_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            lang.APPLIES_TO_AM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNcCreate',
                "caption":            lang.APPLIES_TO_NC_CREATE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNcCreate == 'T' || data.appliesToNcCreate == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNcIdent',
                "caption":            lang.APPLIES_TO_NC_IDENTIFICATION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNcIdent == 'T' || data.appliesToNcIdent == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSr',
                "caption":            lang.APPLIES_TO_SR,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSr == 'T' || data.appliesToSr == true) ? true : false;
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
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
}

export default ProcessCodeListController;
