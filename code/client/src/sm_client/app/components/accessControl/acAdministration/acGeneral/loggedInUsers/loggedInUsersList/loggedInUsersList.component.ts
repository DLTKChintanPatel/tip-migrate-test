// LINT_TAG DEC3DD27AD463822A1543873732AA8188B3607533B708F54938366988F787AD1
'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TempEmptyModel } from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GenericCodeMaintenanceListComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain, LoggedInUsersDomainEventTypes } from "../loggedInUsers.domain";
import { LoggedInUsersListListService } from "./loggedInUsersList.service";

@Component({
    selector: 'logged-in-users-list',
    templateUrl: './loggedInUsersList.html'
})

export class LoggedInUsersList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {

    loggedInUsersListListService: LoggedInUsersListListService;
    domain: LoggedInUsersDomain;
    dataService: DataService;
    vari: any[];

    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(loggedInUsersListListService: LoggedInUsersListListService,
        dataService: DataService,
        loggedInUsersDomain: LoggedInUsersDomain,
        uiRouter: UIRouter,
        tipSharedService: TipSharedService) {
        super("loggedInUsersList", dataService, uiRouter, loggedInUsersDomain, tipSharedService);
        this.loggedInUsersListListService = loggedInUsersListListService;
        this.gridInfo.gridContainer = this.enums.LOGGED_IN_USERS_GRID_CONTAINER; // todo: 've to change 
        this.gridInfo.gridGenericName = this.enums.LOGGED_IN_USERS_GRID_GENERIC_NAME; // todo: 've to change
        
        this.domain = loggedInUsersDomain;
        this.dataService = dataService;
        
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, LoggedInUsersDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.loggedInUsersListListService.getLoggedInUsersColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    /*
    constructor ( dataService, loggedInUsersDomain, loggedInUsersListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'loggedInUsersList', dataService, loggedInUsersDomain, loggedInUsersListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );

        this.loggedInUsersListService = loggedInUsersListService;
        this.userData = this.dataService.getUser().getUserData();

        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();

        this.loggedInUsersGridContainer = this.enums.LOGGED_IN_USERS_GRID_CONTAINER;
        this.loggedInUsersGenericName = this.enums.LOGGED_IN_USERS_GRID_GENERIC_NAME;

        let self = this;
        this.loggedInUsersGridConfig = this.getGridConfig(self);

        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.loggedInUsersListGridData,
            "paginate": false
        } );

        $scope.$on('LOGGED_IN_USERS_CHANGED', function() {
            self.changeSelectedRow();
        });

        $scope.$on('LOGGED_IN_USERS_REFRESH', function() {
            self.refreshLoggedInUsersList();
        });

        this.loadData();
        this.loadModuleLicenseUsageData();
    }
    */

    

    /*

    loadData() {
        let params = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu": this.domain.showAllBu,
        };
        this.loggedInUsersListService.getLoggedInUsersList(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loggedInUsersList) {
                    this.domain.loggedInUsersListGridData = data.loggedInUsersList;
                } else {
                    this.domain.loggedInUsersListGridData = [];
                }
                this.totalUserCount = this.domain.loggedInUsersListGridData.length;
                this.firstLoad = true;
                this.createMapSource();
            }
        });
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store": this.domain.loggedInUsersListGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    getGridConfig(self) {
        $log.info("getGridConfig");
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.loggedInUsersListService.getLoggedInUsersColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding': false,
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info('onContentReady', e);
            if (self.domain.loggedInUsersListGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedRow == null) {
                        self.domain.selectedRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedRow);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.changeSelectedRow();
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

                    self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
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

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedRow = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.selectedRow = e.data;
                self.domain.origRow = angular.copy(self.domain.selectedRow);
                self.domain.currentRecordIndex = e.rowIndex;
            }
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.loggedInUsersGridContainer, this.loggedInUsersGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.loggedInUsersGridContainer, this.loggedInUsersGenericName, this.loggedInUsersGridConfig, this.vari[0]);
        return gridConfig;
    }

    refreshLoggedInUsersList() {
        this.loadData();
        this.loadModuleLicenseUsageData();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.loggedInUsersGridContainer);
        dataGrid.selectRows(this.domain.selectedRow, false).then(() => {
            setTimeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.selectedRow = null;
        let dataGrid = getGridInstance(this.loggedInUsersGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedRow);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.selectedRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    loadModuleLicenseUsageData() {
        this.loggedInUsersListService.getModuleLicenseUsageData().then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentAvg = data.currentAvg;
                this.currentPeak = data.currentPeak;
                this.weekAvg = data.weekAvg;
                this.weekPeak = data.weekPeak;
                this.monthAvg = data.monthAvg;
                this.monthPeak = data.monthPeak;
            }
        });
    }
    */


}

