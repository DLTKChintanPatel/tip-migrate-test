// LINT_TAG C1D93A988FAF50E7A79D6FAF8365704CC5B716D8DDCCBC52F0FC16E6F5D4DEF5
'use strict';
import $log from 'hlog';
import DmHeaderPageController from '../dmHeaderPage.controller'
import GridController from '../../../grid/grid.controller';
//import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from '../../../grid/grid.controller';
class DmHeaderPageListController extends DmHeaderPageController {
    constructor(dmHeaderPageListService, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope, $location, $timeout, dmheaderpageservice) {
        super(dmHeaderPageListService, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmHeaderPageListService = dmHeaderPageListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmHeaderPageService = dmheaderpageservice;
        this.domain = dmheaderpagedomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getDmProcessReportList(this);

        let self = this;

        this.routingListGridData = []
        if(this.domain.originalGridData){
            this.routingListGridData = this.domain.originalGridData;
        }
        this.queryData();

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } );

    } 

    updateGridRow(){
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getDmProcessReportList (self) {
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
            if(self.domain.originalGridData.length > 0){
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0]: {};
                }else{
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
            if (gridDoubleClick(e)) {
                self.domain.currentSelectedRecord = e.data;
                self.navToQueryTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        // gridConfig.onRowClick = ( e ) => {
        //     $log.info( 'onRowClick', e );
        //     if (gridDoubleClick(e)) {
        //         self.domain.currentSelectedRecord = e.data;
        //         self.navToQueryTab(); 
        //     }
        //     // if (gridDoubleClick(e)) {
        //     //     self.domain.currentSelectedRecord = e.data;
        //     //     self.navToQueryTab(); 
        //     // } 
        //     else {
        //         self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
        //         self.domain.currentSelectedRecord = e.data;
        //     }
        // };
        return gridConfig;
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            businessUnit: this.userData.businessUnit,
        };
        this.dataService.getDmProcessReportList( params )
            .then( data => {
                $log.info( 'dmProcessReportList: ', data );
                if ( data.data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.data.dmProcessReportList;
                    this.routingListGridData=this.domain.originalGridData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    
                }
            } );
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'rptHeader',
                caption: lang.REPORT_SETUP_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'rptOrder',
                caption: lang.REPORT_SETUP_ORDER,
            },
            {
                alignment: 'center',
                dataField: 'showReportTitle',
                caption: lang.SHOW_REPORT_TITLE,
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true)? true: false;
                //     return cellvalue;
                // },
            },
            {
                alignment: 'center',
                dataField: 'reportTitle',
                caption: lang.REPORT_TITLE,
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true)? true: false;
                //     return cellvalue;
                // },
            },
            {
                alignment: 'center',
                dataField: 'dfltLinesHeader',
                caption: lang.BLANK_LINE_IN_HEADER,
            },
            {
                alignment: 'center',
                dataField: 'dfltLinesBody',
                caption: lang.BLANK_LINE_IN_BODY,
            },
            {
                alignment: 'center',
                dataField: 'dfltLinesFooter',
                caption: lang.BLANK_LINE_IN_FOOTER,
            },
            {
                alignment: 'center',
                dataField: 'showApprovals',
                caption: lang.SHOW_APPROVALS,
            },
            {
                alignment: 'center',
                dataField: 'showAuthor',
                caption: lang.SHOW_AUTHOR,
            },
            {
                alignment: 'center',
                dataField: 'showOwner',
                caption: lang.SHOW_OWNER,
            },
            {
                alignment: 'center',
                dataField: 'showProject',
                caption: lang.SHOW_PROJECT,
            },
            {
                alignment: 'center',
                dataField: 'showDateReleased',
                caption: lang.SHOW_DATE_RELEASED,
            },
            {
                alignment: 'center',
                dataField: 'showTitle',
                caption: lang.SHOW_DOCUMENT_TITLE,
            },
            {
                alignment: 'center',
                dataField: 'showType',
                caption: lang.SHOW_DOCUMENT_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'showRevision',
                caption: lang.SHOW_DOCUMENT_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'showCategory',
                caption: lang.SHOW_DOCUMENT_CATEGORY,
            },
            {
                alignment: 'center',
                dataField: 'showDepartment',
                caption: lang.SHOW_DEPARTMENT,
            },
            {
                alignment: 'center',
                dataField: 'showChkoutinDetails',
                caption: lang.SHOW_CHECK_OUTIN_DETAILS,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ]
        return columns;
    }
  
}

export default DmHeaderPageListController;
