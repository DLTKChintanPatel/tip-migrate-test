// LINT_TAG D58476F71EF61EBC2DFE89E5AFAF57C5EAA71F3189B64F670A653C38EDA453AE
'use strict';
import $log from 'hlog';
import gtTypeController from '../gtType.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class gtTypeListController extends gtTypeController {
    constructor(gtTypeListService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gtTypeList', dataService, gttypedomain, gtTypeListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeListService = gtTypeListService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.gttypeListGridData = this.domain.gttypelistGridData;
        this.gttypelistGridContainer = 'GT_TYPE_LIST_GRID_CONTAINER';
        this.gttypelistGenericName = 'GT_TYPE_LIST_GRID_GENERIC_NAME';
        this.gttypelistGridConfig = null;
        this.$state = $state;
        this.getGTTypeList();

        let self1 = this;
        $scope.$on('RECORD_CHANGED', function (event) {
            self1.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.gttypelistGridData,
            "paginate": false
        });
    }

    getGTTypeList(refresh) {
        //Clear domain data
        this.gttypelistGridConfig = this.getGtTypeListGridConfigs();
        if (!this.domain.gttypelistGridData || this.domain.gttypelistGridData.length == 0 || !this.$state.previousState.name.includes("app.gttype.gttypeactivation") || refresh) {
            let params = {
                "businessUnit": this.userData.businessUnit,
            };
            this.gtTypeListService.getGTTypeList(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        if (data.gtTypeList && data.gtTypeList.length > 0) {
                            this.gttypeListGridData = data.gtTypeList;
                            this.domain.gttypelistGridData = this.gttypeListGridData;
                            // this.domain.gtTypeNameList = data.gttypelist.map(x => x.typeCode);
                            this.domain.firstLoad = true;
                            this.domain.gtType = {};
                            this.mapSource = new DevExpress.data.DataSource({
                                "store":    this.domain.gttypelistGridData,
                                "paginate": false
                            });
                        }
                    }
                });
        } else {
            this.gttypelistGridData = this.domain.gttypelistGridData;
            this.domain.firstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.domain.gttypelistGridData,
                "paginate": false
            });
        }
    }

    getGtTypeListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtTypeListService.getGTTypeListGridColumns(this.vari[0]);
        //let superOnContentReady = gridConfig.onContentReady;

        //let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        //gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            //superOnContentReady(e);
            let dataGrid = e.component;
            if (this.domain.gttypelistGridData && this.domain.gttypelistGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                //this.domain.currentSelectedRecord = (this.domain.gttypelistGridData && self.domain.gttypelistGridData.length > 0) ? self.domain.gttypelistGridData[0] : {};
                let lastSelectedRow = this.domain.gtType;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.setGTType(rowData);
                        this.getDispositionCodes();
                        this.isGTTypeModuleViewOnly();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.originalGridData = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord((self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            this.domain.setGTType(e.data);
            this.domain.currentRecordIndex = this.domain.gttypelistGridData.indexOf(e.data);
            this.domain.currentSelectedRecord = this.domain.gttypelistGridData[this.domain.currentRecordIndex];
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
            if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                clearTimeout(this.clickTimer);
                this.clickTimer = null;
                this.lastRowCLickedId = e.rowIndex;
                this.$state.go("app.gttype.gttypeactivation");
            } else {
                this.clickTimer = setTimeout(function () {
                    // console.log('single');
                }, 350);
            }
            self.domain.obsoleteDis = (e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
            this.lastRowCLickedId = e.rowIndex;
            this.isGTTypeModuleViewOnly();
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gttypelistGridContainer, self.gttypelistGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gttypelistGridContainer, self.gttypelistGenericName, self.gridConfigList, self.vari[0]);
            //Add refresh button
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.getGTTypeList(true);
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gttypelistGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.getDispositionCodes();
        this.isGTTypeModuleViewOnly();
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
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

    getDispositionCodes() {
        let defer = $.Deferred();
        if (this.domain.gtType && this.domain.gtType.typeCode) {
            let params = {
                "gtType":       this.domain.gtType.typeCode,
                "businessUnit": this.domain.gtType.businessUnit
            };
            this.dataService.getDispositionCodeListForGTType(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#gttypelistWarningMess").modal("show");
                } else {
                    this.domain.dispositionCodeList = data.data.gGTTypeToDispCodeList ? data.data.gGTTypeToDispCodeList : (data.data.gDispCodes ? data.data.gDispCodes : []);
                }
                defer.resolve([]);
            });
        }
        return defer.promise();
    }
}

export default gtTypeListController;