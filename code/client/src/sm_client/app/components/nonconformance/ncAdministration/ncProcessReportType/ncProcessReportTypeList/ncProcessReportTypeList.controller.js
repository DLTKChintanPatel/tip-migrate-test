// LINT_TAG 8A0F018E48EEAE759BAB582469DBBC9B43B1F7A00266567B4A8BDB674DE2307C
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions } from '../../../../grid/grid.controller';

class ncProcessReportTypeListController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeListService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncProcessReportTypeList', dataService, ncprocessreporttypedomain, ncProcessReportTypeListService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeListService = ncProcessReportTypeListService;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        this.processListGridData = [];
        if (this.domain.originalGridData.length > 0) {
            this.processListGridData = this.domain.originalGridData;
        } else {
            this.getProcessReportList();
        }

        var self = this;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.loadData();
            self.updateGridRow();
        } );

        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.updateMapSource();
    }

    updateMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.processListGridData = this.domain.originalGridData;
        }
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
        gridConfig.scrolling = {
            "mode": "standard"
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes( 0 );
                    self.ncProcessReportTypeData = e.component.getSelectedRowsData(0)[0];
                    if (self.ncProcessReportTypeData) {
                        self.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = self.ncProcessReportTypeData;
                    }
                } else if (lastSelectedRow) {
                    this.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentProcessReportGridResults = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentProcessReportGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentProcessReportGridResults[self.domain.currentRecordIndex]);
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToGeneralTab();
                } else {
                    self.domain.currentRecordIndex = self.domain.currentProcessReportGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                    self.updateGridRow();
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncRptType',
                "caption":   lang.REPORT_SETUP_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'ncRptTypeOrder',
                "caption":   lang.REPORT_SETUP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang.SHOW_REPORT_TITLE_APP
            },
            {
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang.SHOW_REPORT_TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'ncRptIntExt',
                "caption":   lang.REPORT_OPTION
            },
            {
                "alignment": 'center',
                "dataField": 'showAttention',
                "caption":   lang.SHOW_ATTENTION_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang.ATTENTION_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'showIntroMtsn',
                "caption":   lang.SHOW_INTRODUCTION_APP
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang.BLANK_LINES_IN_HEADER
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang.BLANK_LINES_IN_BODY
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang.BLANK_LINES_IN_FOOTER
            },
            {
                "alignment": 'center',
                "dataField": 'showCreatePre',
                "caption":   lang.SHOW_CREATE_PRE
            },
            {
                "alignment": 'center',
                "dataField": 'showCauseCa',
                "caption":   lang.SHOW_CAUSE
            },
            {
                "alignment": 'center',
                "dataField": 'showDisposition',
                "caption":   lang.SHOW_DISPOSITION
            },
            {
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang.SHOW_APPROVALS
            },
            {
                "alignment": 'center',
                "dataField": 'showClosure',
                "caption":   lang.SHOW_CLOSURE
            },
            {
                "alignment": 'center',
                "dataField": 'showActionHist',
                "caption":   lang.SHOW_ACTION_HISTORY
            },
            {
                "alignment": 'center',
                "dataField": 'showPartCost',
                "caption":   lang.SHOW_PART_COST
            },
            {
                "alignment": 'center',
                "dataField": 'showCloseMtsn',
                "caption":   lang.SHOW_CLOSING
            },
            {
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang.SHOW_AUTHOR_APP
            },
            {
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'showAuthTile',
                "caption":   lang.SHOW_AUTHORS_TITLE_APP
            },
            {
                "alignment": 'center',
                "dataField": 'authTitle',
                "caption":   lang.SHOW_AUTHORS_TITLE
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportNew',
                "caption":            lang.NEW,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportNew == 'T' || data.allowReportNew == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWca',
                "caption":            lang.WCA_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWca == 'T' || data.allowReportWca == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWcl',
                "caption":            lang.WCL_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWcl == 'T' || data.allowReportWcl == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportSpr',
                "caption":            lang.SPR_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportSpr == 'T' || data.allowReportSpr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWd',
                "caption":            lang.WD_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWd == 'T' || data.allowReportWd == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportCls',
                "caption":            lang.CLS_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportCls == 'T' || data.allowReportCls == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWpd',
                "caption":            lang.WPD_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWpd == 'T' || data.allowReportWpd == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWa',
                "caption":            lang.WA_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWa == 'T' || data.allowReportWa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportVd',
                "caption":            lang.VD_APP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportVd == 'T' || data.allowReportVd == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'defaultPopupCheckbox',
                "caption":   lang.DEFAULT_THE_INCLUDE_POP_UP_INFORMATION,
                "width":     240
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getProcessReportList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        if (this.showChildBUCheckBox()) {
            params.queryLbu = true;
        }
        this.dataService.getNcProcessReportTypeList( params )
            .then( data => {
                $log.info( 'getNcProcessReportTypeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.processReportList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.processListGridData = this.domain.originalGridData;
                    this.updateMapSource();
                }
            } );
    }
}

export default ncProcessReportTypeListController;