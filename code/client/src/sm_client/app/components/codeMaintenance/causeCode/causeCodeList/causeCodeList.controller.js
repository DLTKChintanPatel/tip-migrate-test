// LINT_TAG 950FB943030BC27B99ECE109F76C227B22B2B59C85FCA74482715321F6FA3003
'use strict';
import $log from 'hlog';
import CauseCodeController from '../causeCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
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
