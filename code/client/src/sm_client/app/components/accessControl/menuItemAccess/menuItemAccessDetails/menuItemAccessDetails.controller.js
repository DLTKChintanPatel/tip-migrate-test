// LINT_TAG CCB968C33B33148A562875900F64460F895D20530248FC551443C13E56D10C8A
'use strict';
import $log from 'hlog';
import MenuItemAccessController from '../menuItemAccess.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring,
    gridScrollToRow
} from '../../../grid/grid.controller';
import lodash from 'lodash';
import { openAccessControlModule } from '../../../common/moduleSetup/accessControlModule/accessControlModule.controller';
import { openNonConformanceModule } from "../../../common/moduleSetup/nonConformanceModule/nonConformanceModule.controller";
import { openReceivingInspectionModule } from '../../../common/moduleSetup/receivingInspectionModule/receivingInspectionModule.controller';
import { openCorrectiveActionModule } from '../../../common/moduleSetup/correctiveActionModule/correctiveActionModule.controller';
import { openComplaintHandlingModule } from '../../../common/moduleSetup/complaintHandlingModule/complaintHandlingModule.controller';
import { openAuditManagementModule } from '../../../common/moduleSetup/auditManagementModule/auditManagementModule.controller';
import { openDocumentManagementModule } from '../../../common/moduleSetup/documentManagementModule/documentManagementModule.controller';
import { openSupplierRatingModule } from '../../../common/moduleSetup/supplierRatingModule/supplierRatingModule.controller';
import { openTrainingManagementModule } from '../../../common/moduleSetup/trainingManagementModule/trainingManagementModule.controller';
import { openSerialNumberModule } from '../../../common/moduleSetup/serialNumberModule/serialNumberModule.controller';
import { openInProcessInspectionModule } from '../../../common/moduleSetup/inProcessInspectionModule/inProcessInspectionModule.controller';
import { openStatisticalProcessControlModule } from '../../../common/moduleSetup/statisticalProcessControlModule/statisticalProcessControlModule.controller';
import { openGageAndToolModule } from '../../../common/moduleSetup/gageAndToolModule/gageAndToolModule.controller';
import { openShopFloorExecutionModule } from '../../../common/moduleSetup/shopFloorExecutionModule/shopFloorExecutionModule.controller';
import { openTemperatureControlledInventoryModule } from '../../../common/moduleSetup/temperatureControlledInventoryModule/temperatureControlledInventoryModule.controller';
import { openMasterDataModule } from '../../../common/moduleSetup/masterDataModule/masterDataModule.controller';
import { openAdvProductQualityModule } from '../../../common/moduleSetup/advProductQualityModule/advProductQualityModule.controller';
import { openRiskManagementModule } from '../../../common/moduleSetup/riskManagementModule/riskManagementModule.controller';
import { openFailureModeEffectsModule } from '../../../common/moduleSetup/failureModeEffectsModule/failureModeEffectsModule.controller';
import { openChangeManagementModule } from '../../../common/moduleSetup/changeManagementModule/changeManagementModule.controller';

class MenuItemAccessDetailsController extends MenuItemAccessController {
    constructor(dataService, menuItemAccessDomain, menuItemAccessDetailsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('menuItemAccessDetails', dataService, menuItemAccessDomain, menuItemAccessDetailsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.dataService = dataService;
        this.menuItemAccessDetailsScope = $scope;
        this.domain = menuItemAccessDomain;
        this.menuItemAccessDetailsService = menuItemAccessDetailsService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.defaultAccessType = "N";
        this.viewonlyAccessType = "V";
        this.setAccessOptions();
        this.domain.accessTypeChanged = false;
        if (!this.domain.currentSelectedModule) {
            $state.go('app.accesscontrol.menuitemaccess.securitygrouplist');
        }

        if ((this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType == "E") && (this.userData.consolidatedSecurityGroup.viewOnlySecurityGroup == "F")) {
            this.domain.viewOnlyUser = false;
        } else {
            this.domain.viewOnlyUser = true;
        }
        this.unChangedMenuItemAccessData = [];
        this.menuItemAccessListGridCanEdit = true;
        this.menuItemAccessListGridContainer = this.enums.MENU_ITEM_ACCESS_GRID_CONTAINER;
        this.menuItemAccessListGenericName = this.enums.MENU_ITEM_ACCESS_GENERIC_NAME;
        this.currentSelectedMenuItemAccessRecord = null;
        this.currentRecordIndex = 0;
        this.menuTypeDefinition = {
            'M': this.vari[0].MAIN_MENU,
            'S': this.vari[0].SUBMENU,
            'F': this.vari[0].FORM,
            'T': this.vari[0].TABSHEET
        };
        this.loadMenuItemAccessList();
        let self = this;
        $scope.$on('MODULE_TYPE_CHANGED', function (event, arg) {
            self.initializeGrid();
        });
        $scope.$on('SECURITY_GROUP_RECORD_CHANGED', function (event, arg) {
            self.setAccessOptions();
            self.initializeGrid();
        });

        $scope.$on('DOWNLOAD_REPORT_CLICKED', function (event, arg) {
            self.downloadReportClicked();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info(" tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    setAccessOptions() {
        if (this.domain &&
            this.domain.currentSelectedSecurityGroupRecord &&
            this.domain.currentSelectedSecurityGroupRecord.viewOnlySecurityGroup == "T") {
            this.accessTypeOptions = [ {
                "id":   'V',
                "name": this.vari[0].VIEW_ONLY_ACCESS
            }, {
                "id":   'N',
                "name": this.vari[0].NO_ACCESS
            } ];
            this.accessTypes = [
                { "dbValue": "V", "dispValue": "View Only Access" },
                { "dbValue": "N", "dispValue": "No Access" }
            ];
            this.viewonlysecgrp = true;
        } else {
            this.accessTypeOptions = [ {
                "id":   'E',
                "name": this.vari[0].EDIT_ACCESS
            }, {
                "id":   'V',
                "name": this.vari[0].VIEW_ONLY_ACCESS
            }, {
                "id":   'N',
                "name": this.vari[0].NO_ACCESS
            } ];
            this.accessTypes = [
                { "dbValue": "E", "dispValue": "Edit Access" },
                { "dbValue": "V", "dispValue": "View Only Access" },
                { "dbValue": "N", "dispValue": "No Access" }
            ];
            this.viewonlysecgrp = false;
        }
    }

    initializeGrid() {
        this.currentSelectedMenuItemAccessRecord = null;
        this.currentRecordIndex = 0;
        this.domain.accessTypeChanged = false;
        this.loadMenuItemAccessList();
    }

    confirmCancelChanges() {
        let confirmMessage = this.vari[0].CANCEL_CURRENT_CHANGES;
        this.messageDialogBoxService.show(confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.cancelAccessTypeChanges();
                }
            });
    }

    setDefaultAccessType() {
        let self = this;
        this.menuItemAccessGridData = this.menuItemAccessGridData.map(menuItem => {
            if (menuItem.menuType == 'S' || menuItem.menuType == 'M') {
                return menuItem;
            }
            menuItem.accessType = this.defaultAccessType;
            return menuItem;
        });
        this.domain.accessTypeChanged = true;
    }

    setRecord(record) {
        let dataGrid = getGridInstance(this.menuItemAccessListGridContainer);
        this.currentSelectedMenuItemAccessRecord = record;
        this.changeSelectedRow();
        //this.scrollToSelectedListRow(dataGrid, this.currentRecordIndex);
    }

    prevRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1 && this.currentRecordIndex > 0) {
            this.currentRecordIndex--;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1 && this.currentRecordIndex < this.currentGridResults.length - 1) {
            this.currentRecordIndex++;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1) {
            this.currentRecordIndex = 0;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.currentGridResults && this.currentGridResults.length > 1) {
            this.currentRecordIndex = this.currentGridResults.length - 1;
            this.setRecord(this.currentGridResults[this.currentRecordIndex]);
        }
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    generateAcModuleAccessListForSave() {
        let acModuleAccessList = [];
        let unChangedMenuItemById = {};

        for (let menuItem of this.unChangedMenuItemAccessData) {
            unChangedMenuItemById[menuItem.menuId] = menuItem;
        }

        for (let menuItem of this.menuItemAccessGridData) {
            if (menuItem.menuType == 'M' || menuItem.menuType == 'S') continue;
            if (menuItem.accessType == unChangedMenuItemById[menuItem.menuId].accessType) continue;

            let acModuleAccess = {};
            if (menuItem.acModuleAccessPk != -1) {
                acModuleAccess.acModuleAccessPk = menuItem.acModuleAccessPk;
            }
            acModuleAccess.securityGroup = menuItem.securityGroup;
            acModuleAccess.moduleType = menuItem.moduleType;
            acModuleAccess.accessType = menuItem.accessType;
            acModuleAccess.acGtsn = (menuItem.acGtsn) ? menuItem.acGtsn : ((this.domain.gtTool && this.domain.gtTool.menuGtAccessRecord && this.domain.gtTool.menuGtAccessRecord.acGtsn) ? this.domain.gtTool.menuGtAccessRecord.acGtsn : 0);
            acModuleAccess.menuId = menuItem.menuId;
            acModuleAccess.businessUnit = menuItem.businessUnit;
            if (!acModuleAccess.securityGroup) acModuleAccess.securityGroup = this.domain.currentSelectedSecurityGroupRecord.securityGroup;
            if (!acModuleAccess.businessUnit) acModuleAccess.businessUnit = this.userData.businessUnit;
            acModuleAccessList.push(acModuleAccess);
        }
        return acModuleAccessList;
    }

    updateModuleAccessKey(moduleAccessChanges) {
        let moduleAccessById = {};
        for (let moduleAccess of moduleAccessChanges) {
            moduleAccessById[moduleAccess.menuId] = moduleAccess;
        }
        for (let menuItem of this.menuItemAccessGridData) {
            if (moduleAccessById.hasOwnProperty(menuItem.menuId)) {
                menuItem.acModuleAccessPk = moduleAccessById[menuItem.menuId].acModuleAccessPk;
            }
        }
    }

    saveMenuItemAccessList() {
        const params = {
            "businessUnit":       this.userData.businessUnit,
            "securityGroup":      this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "moduleType":         this.domain.currentSelectedModule,
            "acModuleAccessList": this.generateAcModuleAccessListForSave()
        };
        this.menuItemAccessDetailsService.saveMenuItemAccessList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.moduleAccessChanges) {
                    this.updateModuleAccessKey(data.moduleAccessChanges);
                    this.unChangedMenuItemAccessData = lodash.cloneDeep(this.menuItemAccessGridData);
                    this.domain.accessTypeChanged = false;
                }
            }
        });
    }

    cancelAccessTypeChanges() {
        this.menuItemAccessGridData = lodash.cloneDeep(this.unChangedMenuItemAccessData);
        this.domain.accessTypeChanged = false;
    }

    loadMenuItemAccessList() {
        if (this.domain.currentSelectedModule == 'GT' && !this.domain.gtTool.menuGtAccessRecord) {
            this.warningNoStockroom = this.vari[0].WARNING_STOCKROOM_TOOLTYPE_RELATION;
            angular.element('#warningNoToolStockroom').modal('show');
            this.menuItemAccessListGridConfig = this.listGetGridConfig(this);
            this.menuItemAccessGridData = [];
            this.currentGridResults = [];
            this.domain.viewOnlyUser = this.domain.currentSelectedSecurityGroupRecord.viewOnlySecurityGroup == true ? "T" : "F";
            return;
        }
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "moduleType":    this.domain.currentSelectedModule,
            "acGtsn":        this.domain.gtTool.menuGtAccessRecord.acGtsn ?
                this.domain.gtTool.menuGtAccessRecord.acGtsn : -1
        };
        this.menuItemAccessDetailsService.getMenuItemAccessList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.menuItemAccessList) {
                    //TODO Archive maintenance and  Purge maintenance
                    //39580 Removed Archive maintenance and Purge maintenance and Archive/Purge submenu from list
                    let tempMenuItemAccessList = [ 860, 861, 939 ];
                    let filterMenuItemAccessList = data.menuItemAccessList.filter(element => !tempMenuItemAccessList.includes(element.menuId));
                    if (!this.userData.licenseInfo.fleetManagement) {
                        let filteredOut = [ 'frmSnLogEvents', 'frmSnEvents', 'frmMTBFReporting' ];
                        filterMenuItemAccessList = filterMenuItemAccessList.filter(element => !filteredOut.includes(element.menuItem));
                    }
                    this.menuItemAccessGridData = this.buildHierarchyList(filterMenuItemAccessList);
                    // this.menuItemAccessGridData = this.buildHierarchyList(data.menuItemAccessList);
                    this.unChangedMenuItemAccessData = lodash.cloneDeep(this.menuItemAccessGridData);
                    this.mapSource = new DevExpress.data.DataSource({
                        "store":    this.menuItemAccessGridData,
                        "paginate": false
                    });
                    this.menuItemAccessListGridConfig = this.listGetGridConfig(this);
                } else {
                    this.menuItemAccessGridData = [];
                    this.currentGridResults = [];
                }
            }
        });
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.menuItemAccessDetailsService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = false;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = false;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.viewOnlyUser,
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false,
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };

        gridConfig.scrolling = {
            "mode": 'standard'
        };

        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.menuItemAccessListGridContainer);

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            if (this.menuItemAccessGridData.length > 0) {
                let lastSelectedRow = self.currentSelectedMenuItemAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.menuItemAccessRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.menuItemAccessRowData) {
                        this.currentSelectedMenuItemAccessRecord = self.menuItemAccessRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.currentGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.currentGridResults = items;
                            if (!self.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.currentRecordIndex = 0;
                                } else {
                                    self.currentRecordIndex = newCurrentRecordIndex;
                                }
                                self.currentSelectedRecord = self.currentGridResults[self.currentRecordIndex];
                                self.changeSelectedRow(self);
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedMenuItemAccessRecord = e.data;
                this.currentRecordIndex = this.menuItemAccessGridData.indexOf(e.data);
                console.log(this);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach(function (column) {
                column.allowEditing = false;
                if (column.dataField === 'menuItemDesc') {
                    column.cssClass = "keepSpaces";
                } else if (column.dataField === 'accessType') {
                    column.allowEditing = true;
                    column.lookup = {
                        "dataSource": function () {
                            var dataSourceConfiguration = {
                                "store": self.accessTypes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'dbValue',
                        "displayExpr": 'dispValue'
                    };
                }
            });
        };

        gridConfig.onEditingStart = (row) => {
            this.currentSelectedMenuItemAccessRecord = row.data;
            this.currentRecordIndex = this.menuItemAccessGridData.indexOf(row.data);
            this.changeSelectedRow();
            if (row.data.menuType == "M" || row.data.menuType == "S") {
                row.cancel = true;
            }
        };

        gridConfig.onRowUpdated = (row) => {
            this.domain.accessTypeChanged = true;
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.menuItemAccessListGridContainer);
        dataGrid.selectRows(this.currentSelectedMenuItemAccessRecord, false);
    }

    processMenuItemDescription(menuItem) {
        menuItem.menuTypeDefinition = this.menuTypeDefinition[menuItem.menuType];
        menuItem.menuItemDesc = this.getVariMessage(menuItem.menuItemDesc);
        let tabSpace = '\t'; // tab space
        menuItem.menuItemDesc = tabSpace.repeat(menuItem.level) + menuItem.menuItemDesc;
    }

    traversingTree(node, childList, hierarchyList, menuItemByMenuId, visited) {
        if (visited[node.menuId]) {
            return;
        }
        visited[node.menuId] = true;
        hierarchyList.push(node);
        this.processMenuItemDescription(node);

        for (let childId of childList[node.menuId]) {
            let child = menuItemByMenuId[childId];
            child.level = node.level + 1;
            this.traversingTree(child, childList, hierarchyList, menuItemByMenuId, visited);
        }
    }

    topologicalSort(nodeId, childList, visited, list) {
        visited[nodeId] = 1;
        for (let childId of childList[nodeId]) {
            if (!visited.hasOwnProperty(childId)) {
                this.topologicalSort(childId, childList, visited, list);
            }
        }
        list.push(nodeId);
    }

    buildHierarchyList(menuItems) {
        let menuItemByMenuId = {};
        let childList = {};

        for (let menuItem of menuItems) {
            menuItem.level = 0;
            menuItemByMenuId[menuItem.menuId] = menuItem;
            childList[menuItem.menuId] = [];
        }

        for (let menuItem of menuItems) {
            const parentId = menuItem.parentMenuId;
            if (childList.hasOwnProperty(parentId)) {
                childList[parentId].push(menuItem.menuId);
            }
        }

        let topoSortList = [];
        let visited = {};
        for (let menuId in menuItemByMenuId) {
            if (!visited.hasOwnProperty(menuId)) {
                this.topologicalSort(menuId, childList, visited, topoSortList);
            }
        }
        topoSortList.reverse();

        topoSortList = topoSortList.sort((itemA, itemB) => {
            return menuItemByMenuId[itemA].moduleSeq - menuItemByMenuId[itemB].moduleSeq;
        });

        for (let menuItem of menuItems) {
            if (childList[menuItem.menuId]) {
                childList[menuItem.menuId] = childList[menuItem.menuId].sort((itemA, itemB) => {
                    return menuItemByMenuId[itemA].moduleSeq - menuItemByMenuId[itemB].moduleSeq;
                });
            }
        }

        let hierarchyList = [];
        let traversed = [];
        for (let menuId of topoSortList) {
            let menuItem = menuItemByMenuId[menuId];
            if (menuItem.level === 0) {
                this.traversingTree(menuItem, childList, hierarchyList, menuItemByMenuId, traversed);
            }
        }

        // hierarchyList = hierarchyList.sort((itemA, itemB) => {
        //     return itemA.moduleSeq - itemB.moduleSeq;
        // });

        return hierarchyList;
    }

    openModuleSetup() {
        switch (this.domain.currentSelectedModule) {
            case "AC":
                openAccessControlModule(this);
                break;
            case "NC":
                openNonConformanceModule(this);
                break;
            case "RI":
                openReceivingInspectionModule(this);
                break;
            case "CA":
                openCorrectiveActionModule(this);
                break;
            case "CH":
                openComplaintHandlingModule(this);
                break;
            case "AM":
                openAuditManagementModule(this);
                break;
            case "DM":
                openDocumentManagementModule(this);
                break;
            case "SR":
                openSupplierRatingModule(this);
                break;
            case "TM":
                openTrainingManagementModule(this);
                break;
            case "IP":
                openInProcessInspectionModule(this);
                break;
            case "SN":
                openSerialNumberModule(this);
                break;
            case "SPC":
                openStatisticalProcessControlModule(this);
                break;
            case "GT":
                openGageAndToolModule(this);
                break;
            case "SFE":
                openShopFloorExecutionModule(this);
                break;
            case "TCM":
                openTemperatureControlledInventoryModule(this);
                break;
            // case "MD":
            //     openMasterDataModule(this);
            //     break;
            case "APQ":
                openAdvProductQualityModule(this);
                break;
            case "RSK":
                openRiskManagementModule(this);
                break;
            case "FME":
                openFailureModeEffectsModule(this);
                break;
            case "CM":
                openChangeManagementModule(this);
                break;
            default:
                break;
        }
    }

    downloadReportClicked() {
        this.showSqlQueryOnReport = false;
        angular.element('#MenuItemAccessReportModal').modal('show');
    }

    downloadMenuItemAccessReport () {
        let menuItemAccessListForReport = angular.copy(this.menuItemAccessGridData);
        menuItemAccessListForReport.forEach(row => {
            row.menuType = this.menuTypeDefinition[row.menuType];
        });
        let params = {
            "menuItemAccessList": menuItemAccessListForReport,
            "showSqlQuery":       this.showSqlQueryOnReport,
            "businessUnit":       this.userData.businessUnit,
            "securityGroup":      this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            "moduleType":         this.domain.currentSelectedModule,
            "acGtsn":             this.domain.gtTool.menuGtAccessRecord.acGtsn ?
                this.domain.gtTool.menuGtAccessRecord.acGtsn : -1
        };
        this.dataService.downloadMenuItemAccessReport(params).then(result => {
            let contentDispositionHeader = result.headers('Content-Disposition');
            let fileName =  this.extractReportFileNameFromHeader(contentDispositionHeader);
            let file = new Blob([ result.data ], { "type": 'octet/stream' });
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
            angular.element('#MenuItemAccessReportModal').modal('hide');
        });
    }
}

export default MenuItemAccessDetailsController;
