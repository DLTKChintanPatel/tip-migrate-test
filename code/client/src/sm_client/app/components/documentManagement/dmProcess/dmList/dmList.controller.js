// LINT_TAG FE76D14D42DC6912EF54ADA6EA1CD80749BF3E70D40D6FD502047560A587B1FD
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class dmListController extends dmProcessController {
    constructor(dmListService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http) {
        super('dmList', dmListService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http);
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME;
        this.dmListService = dmListService;
        this.domain = dmprocessdomain;
        this.qyeryButton = false;
        this.disObsoleteBtn(true);

        this.autoload = (this.domain.dmResults.length > 0 || this.passedQuery) ? false : true;
        this.queryArg = {
            "queryType": 'DM',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.loadDmListGrid,
            "autoLoad": this.autoload,
            "ctx": this
        };

        this.dmListGridData = this.domain.dmResults;
        let self = this;
        if (this.vari) {
            this.dmListGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmListGridConfig = self.listGetGridConfig(self);
            });
        }

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

    }


    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0], this.$scope, this.$compile);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.columnAutoWidth = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);

            if (this.domain.dmResults.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                var dataGrid = getGridInstance(self.dmListGridContainer);
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.dmRowData = e.component.getSelectedRowsData(0)[0];
                    self.domain.setSelectedListRow(self.dmRowData);
                    self.listGridSelect(self.dmRowData);
                    self.domain.obsoleteDis = (self.dmRowData.dmStatus == 'OBS' ? true : false || self.dmRowData.dmStatus == 'VD' ? true : false);
                    // if (self.chPwAdmin.allowViewWdPriorToWcl == 'F' && self.isLowerThanWCL(self.chRowData)) {
                    //     $('#chDisposition').hide();
                    // } else {
                    //     $('#chDisposition').show();
                    // }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                    self.listGridSelect(lastSelectedRow);
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.setCurrentGridResults(items);
                            if (!self_.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                //self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                                // } else {
                                //     self_.firstLoad = false;
                            }
                        });
                    // } else {
                    //     self_.firstLoad = false;
                }

                // if (Object.keys(self.domain.getChData()).length == 0) {
                //     self.loadSelectedListRow(self.domain.selectedListRow);
                // }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.clear();
        };
        gridConfig.onRowClick = (e) => {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
            if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                clearTimeout(this.clickTimer);
                this.clickTimer = null;
                this.lastRowCLickedId = e.rowIndex;
                self.listGridSelect(e.key);
            } else {
                this.clickTimer = setTimeout(function () {
                    // console.log('single');
                    self.listGridSelect(e.key);
                }, 350);
            }
            self.domain.obsoleteDis = (e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
            this.lastRowCLickedId = e.rowIndex;
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        // gridConfig.stateStoring = self.ourInitGridStateStoring(self.dmListGridContainer, self.dmListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dmListGridContainer, self.dmListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            let mr = {
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": self.vari[0].REFRESH,
                    "icon": "refresh",
                    "onClick": () => {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
            //Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.pivotGridConfig, self.dmListGridData);
        };
        return gridConfig;
    }

    ourInitGridStateStoring(gridContainer, genericConfigName) {
        let config = {
            "enabled": true,
            "savingTimeout": 5000,
            "type": 'custom',
            "customLoad": () => {
                return this.dataService.getGridLayout(this.getUser(), genericConfigName, null);
            },
            "customSave": (e) => {
                for (let additionalColumn of this.additionalColumns) {
                    for (let i = e.columns.length - 1; i >= 0; i--) {
                        if (additionalColumn.dataField === e.columns[i].dataField) {
                            e.columns.splice(i, 1);
                        }
                    }
                }
                return this.dataService.setGridLayout(this.getUser(), genericConfigName, null, e);
            }
        };
        return config;
    }

    loadDmListGrid(params) {
        this.domain.lastQuery = params;
        var self = this;
        //params = {}; //TODO - Remove
        if (params) {
            this.dmListGridData = this.dataService.queryDmDocument(params)
                .then(data => {
                    $log.info('loadDmListGrid Received: ', data);
                    if (data.data.message) {
                        self.$state.go('error', { "data": data.data.message });
                    } else {
                        self.dmListGridData = data.data.resultList ? data.data.resultList : [];
                        self.pivotGridConfig = updatePivotGridConfig(self.dmListGridData);
                        self.mapSource = new DevExpress.data.DataSource({
                            "store": self.dmListGridData,
                            "paginate": false
                        });
                        self.domain.dmResults = data.data.resultList;
                        self.domain.currentRecordIndex = 0;
                        self.firstLoad = true;
                        self.repaintGrid = true;
                        if(data.data.resultList && data.data.resultList.length == 1) {
                            //this.listGridSelect(data.data.resultList[0]);
                        }
                    }
                    $log.info('RESULTS: ', data);
                });
        }
    }

    
    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentDmRecordIndex);
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    listGridSelect(rowData) {
        $log.info('listGridSelect', rowData);
        if (rowData) {

            self = this;
            this.domain.currentDmRecordIndex = this.domain.dmResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.dmResults[this.domain.currentDmRecordIndex];
            self.domain.setSelectedListRow(rowData);
            self.changeSelectedRow();

            self.domain.clearDmData();

            let request = {
                "dmsn": rowData.dmsn,
                "rowBu": rowData.businessUnit,
                "businessUnit": self.userData.businessUnit,
            };
            this.dataService.getDmRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        self.domain.setDmData(data.data);
                        // super.setHeaderInfo(data.data.chRecord, this.parentScope);
                        // this.domain.setChType(data.data.chRecord.chType);
                        // if (navigateToPage) {
                        //     self.navigateToIdentificationTab(rowData);
                        // }
                        console.log(self.domain.dmData)
                    }
                });
        }
    }

    getListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'dmsn',
                caption: lang.DM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'documentIdentifier',
                caption: lang.IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.DM_REVISION
            },
            {
                alignment: 'center',
                dataField: 'parentDocument',
                caption: lang.PARENT_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'dmStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang.ASSIGNED_TO
            },
            {
                alignment: 'center',
                dataField: 'docTitle',
                caption: lang.TITLE
            },
            {
                alignment: 'center',
                dataField: 'docAuthor',
                caption: lang.AUTHOR
            },
            {
                alignment: 'center',
                dataField: 'owner',
                caption: lang.OWNER
            },
            {
                alignment: 'center',
                dataField: 'dmCategory',
                caption: lang.DM_CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.DM_TYPE_CODE
            },
            {
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'checkedoutBy',
                caption: lang.CHECKED_OUT_BY
            },
            {
                alignment: 'center',
                dataField: 'dateCheckedin',
                caption: lang.DATE_CHECKED_IN
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'dmReferenceDoc',
                caption: lang.REFERENCE_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'documentRevision',
                caption: lang.DOCUMENT_REVISION
            },
            {
                alignment: 'center',
                dataField: 'docSuperseded',
                caption: lang.DOCUMENT_SUPERSEDED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'docReviewDate',
                caption: lang.DOCUMENT_REVIEW_DATE
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.OWNED_BY_PARENT
            // },
            {
                alignment: 'center',
                dataField: 'parentDocument',
                caption: lang.PARENT_DM_NUMBER
            },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.PARENT_DM_REVISION
            // },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.MODULE_CODE
            // },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.SEQUENCE_NUMBER
            // },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                caption: lang.DATE_NEXT_ESCALATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_ESCALATION_ID
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poLine',
                caption: lang.PO_LINE
            },
            {
                alignment: 'center',
                dataField: 'dateCreate',
                caption: lang.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY_RATING
            },
            {
                alignment: 'center',
                dataField: 'dateReleased',
                caption: lang.DATE_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.DOCUMENT_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'productGroup',
                caption: lang.PRODUCT_GROUP
            },
            {
                alignment: 'center',
                dataField: 'productSubgroup',
                caption: lang.PRODUCT_SUB_GROUP
            },
            {
                alignment: 'center',
                dataField: 'fracasIdentifier',
                caption: lang.FRACAS_IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'detailTaskPlanReq',
                caption: lang.TASK_PLAN_REQUIRED
            }
        ];
        return columns;
    }


   
}

export default dmListController;