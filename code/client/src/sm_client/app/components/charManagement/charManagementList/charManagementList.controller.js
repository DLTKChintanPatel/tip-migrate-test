// LINT_TAG 1C0DABF872731A873BA4C13DB15814BC48CF0A9B74894313B1DD4B6741D1589F
'use strict';
import $log from 'hlog';
import CharManagementController from '../CharManagement.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, getAllSortOptions } from './../../grid/grid.controller';
import lodash from 'lodash';
class CharManagementListController extends CharManagementController {
    constructor(charManagementFormViewService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, charManagementService, messageDialogBoxService, charManagementListService) {
        super("charManagementFormView", charManagementService, dataService, $state, charManagementDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, charManagementListService);
        this.scope = $scope;
        this.charManagementFormViewService = charManagementFormViewService;
        this.charManagementListService = charManagementListService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        let self = this;

        this.gridListContainer = this.enums.CHAR_MANAGEMENT_LIST_CONTAINER;
        this.gridListGenericName = this.enums.CHAR_MANAGEMENT_LIST_GENERIC_NAME;
        this.gridListConfig = this.getCharManagementListGridConfigs(self);
        this.domain.currentSelectedRecord = null;

        this.activate();
        this.loadActivePartNumRelList();
        this.loadCharMngmntAllBubbles();

        this.scope.$on('RECORD_CHANGED', function() {
            self.updateGridRow();
        });
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.charManagementListGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    getCharManagementListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.charManagementListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.charManagementListGridData[0];
                        self.domain.currentRecordIndex = 0;
                    }
                    self.domain.currentRecordIndex = self.domain.charManagementListGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.charManagementListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.charManagementListGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.charManagementListGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToFormView();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.charManagementListGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.charManagementListGridData.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.charManagementListGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.charManagementListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }
    loadActivePartNumRelList() {
        let params = {
            "gCharManagementPkList": [],
            "businessUnit":          this.userData.businessUnit
        };
        params.gCharManagementPkList = lodash.map(this.domain.originalGridData, gCharManagementRec => gCharManagementRec.gCharManagementPk);
        this.charManagementListService.getCharManagementActivePartNumRelList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.activePartNumRelList = data.activePartNumRelList ? data.activePartNumRelList : [];
            }
        });
    }
    loadCharMngmntAllBubbles() {
        let params = {
            "gCharManagementPkList": [],
            "businessUnit":          this.userData.businessUnit
        };
        params.gCharManagementPkList = lodash.map(this.domain.originalGridData, gCharManagementRec => gCharManagementRec.gCharManagementPk);
        this.charManagementListService.getCharManagementAllBubbles(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.charMngmntAllBubbles = data.bubblesList ? data.bubblesList : [];
            }
        });
    }
}

export default CharManagementListController;
