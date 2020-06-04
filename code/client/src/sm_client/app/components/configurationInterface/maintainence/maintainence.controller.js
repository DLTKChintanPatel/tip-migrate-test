// LINT_TAG E848C7147A01661FC90545AB1730E7479300601AC6AC7ED398696382C934B0FD
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSaveEditData, gridRefresh } from '../../grid/grid.controller';

class maintainenceController extends configurationInterface {
    constructor(maintainenceService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('maintainence', dataService, configurationInterfacedomain, maintainenceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.maintainenceService = maintainenceService;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.maintainencedTypes = [ "", "Minutes", "Hours", 'Daily', 'Weekly', 'Monthly' ];
        this.daysList = [ "", "MON", "TUE", 'WED', 'THURS', 'FRI', 'SAT', 'SUN' ];
        this.monthList = [ 0, 1, 2, 3, 4, 5, 6, 7 ];
        this.queryData = {};
        this.gridLabel = [];
        this.getActiveRecords();
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            console.log(JSON.stringify(this.queryData));
        }
        $scope.$on('maintainence', function (event, data) {
            this.queryData = data;
        });

        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            let promises = [];
            for (let i = 0; i < this.agentGrids.length; i++) {
                let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
                let promise = dataGrid.saveEditData();
                promises.push(promise);
            }
            Promise.all(promises).then(data => {
                this.saveAgentGridMaintenanceData(false, false);
            });
        });

        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.cancelAgentGridMaintenanceEdits();
        });

        this.showPendingRecords = false;
        this.showSentRecords = false;
        this.showErrorRecords = true;
        this.basicGridContainerName = this.enums.GRID_AGENT_MAINTENANCE_CONTAINER;
        this.getAgentGridComponents();
        this.initializeGridPaginatedDataSource();
        this.getAgentMaintenanceGridColumns(this.vari[0]);
        // this.getAgentMaintenanceGridData();
        this.messageDialogBoxService = messageDialogBoxService;
    }

    getActiveRecords() {
        this.getServerInfo();
    }
    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.queryData.loginId = rows[0].loginId;
    }

    maintainencedTypesShowhide(value) {
        console.log(this.queryData.maintainencedType);
    }

    getServerInfo() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.interfaceServer = data.data.agentServers;
            } else {
                this.interfaceServer = [];
            }
            console.log(JSON.stringify(data.data.agentInfoList));
        });
    }

    getAgentMaintenanceGridData() {
        if (!this.queryData) {
            return;
        }
        this.agentMaintenanceGrid = {};
        let filteredStatuses = [];
        if (this.showPendingRecords) {
            if (this.boundType == "in") {
                filteredStatuses.push('A');
            } else if (this.boundType == "out") {
                filteredStatuses.push('R');
            }
        }
        if (this.showErrorRecords) {
            filteredStatuses.push('E');
        }
        if (this.showSentRecords) {
            if (this.queryData.agentType === "SNAssign") {
                filteredStatuses.push('D');
            } else {
                filteredStatuses.push('C');
            }
        }
        let params = {
            "agentType":        this.queryData ? this.queryData.agentType : "",
            "hostMrpType":      this.queryData.mrpType,
            "filteredStatuses": filteredStatuses,
            "boundType":        this.boundType,
            "businessUnit":     this.domain.originalGridDataFromInterface.businessUnit
        };
        this.dataService.getAgentMaintenanceGridData(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.distributeAgentGridData({});
            } else {
                if (data.data.gridData) {
                    this.domain.recordEdited = false;
                    let agentGridData = this.processGridData(data.data.gridData);
                    this.distributeAgentGridData(agentGridData);
                }
            }
        });
    }

    distributeAgentGridData(agentGridData) {
        let agentType = this.queryData.agentType;
        let boundType = this.getBoundType();
        switch (agentType) {
            case "ASL":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgAslData ? agentGridData.stgAslData : [];
                if (this.queryData.mrpType === "ORACLE") {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgAslStatusData ? agentGridData.stgAslStatusData : [];
                }
                break;
            case "BOM":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgBomUpperData ? agentGridData.stgBomUpperData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgBomLowerData ?
                    agentGridData.stgBomLowerData : [];
                break;
            case "Commodity":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgCommCodeData ? agentGridData.stgCommCodeData : [];
                break;
            case "Contract":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgProjectData ? agentGridData.stgProjectData : [];
                break;
            case "Customer":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgCustomerData ? agentGridData.stgCustomerData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgCustomerSitesData ? agentGridData.stgCustomerSitesData : [];
                if (this.queryData.mrpType === "ORACLE" || this.queryData.mrpType === "TIPQA") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgCustomerSiteContactsData ? agentGridData.stgCustomerSiteContactsData : [];
                }
                break;
            case "Department":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgDepartmentsData ? agentGridData.stgDepartmentsData : [];
                break;
            case "ItemMaster":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgItemMasterData ? agentGridData.stgItemMasterData : [];
                break;
            case "Personnel":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgPersonnelData ? agentGridData.stgPersonnelData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgPersonnelBumData ? agentGridData.stgPersonnelBumData : [];
                if (this.queryData.mrpType === "TIPQA") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgPersonnelBumJobData ? agentGridData.stgPersonnelBumJobData : [];
                }
                break;
            case "POLine":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgPoLineItemData ? agentGridData.stgPoLineItemData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgPoLineItemClauseData ? agentGridData.stgPoLineItemClauseData : [];
                break;
            case "Inventory":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSnTransactionsData ? agentGridData.stgSnTransactionsData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgLotTransactionsData ? agentGridData.stgLotTransactionsData : [];
                break;
            case "Receiver":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgReceiverData ? agentGridData.stgReceiverData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgSerialNumData ? agentGridData.stgSerialNumData : [];
                if (this.queryData.mrpType === "TIPQA") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgReceiverDatesData ? agentGridData.stgReceiverDatesData : [];
                }
                break;
            case "ReceiverStock":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgReceiverStockData ? agentGridData.stgReceiverStockData : [];
                break;
            case "RepairOrder":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgRepairOrderData ? agentGridData.stgRepairOrderData : [];
                break;
            case "Routing":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgRouteCodeData ? agentGridData.stgRouteCodeData : [];
                break;
            case "SNAssign":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.intSnTransStampData ? agentGridData.intSnTransStampData : [];
                break;
            case "Vendor":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgVendorData ? agentGridData.stgVendorData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgVendorSitesData ? agentGridData.stgVendorSitesData : [];
                break;
            case "WorkCenter":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgWorkCenterData ? agentGridData.stgWorkCenterData : [];
                break;
            case "WorkOrder":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgWorkOrderData ? agentGridData.stgWorkOrderData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgWorkOrderRouteHeaderData ? agentGridData.stgWorkOrderRouteHeaderData : [];
                this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgWorkOrderOperationSteps ? agentGridData.stgWorkOrderOperationSteps : [];
                this.agentMaintenanceGrid[this.agentGrids[3].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                this.agentMaintenanceGrid[this.agentGrids[4].grid] = agentGridData.stgWoPickListData ? agentGridData.stgWoPickListData : [];
                this.agentMaintenanceGrid[this.agentGrids[5].grid] = agentGridData.stgBomUpperData ? agentGridData.stgBomUpperData : [];
                this.agentMaintenanceGrid[this.agentGrids[6].grid] = agentGridData.stgBomLowerData ? agentGridData.stgBomLowerData : [];
                break;
            case "ASLOut":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostVendorPartStatusData ? agentGridData.gHostVendorPartStatusData : [];
                break;
            case "ReceiverOut":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.gHostTransDispData ? agentGridData.gHostTransDispData : [];
                break;
            case "MaterialTransactions":
                this.agentMaintenanceGrid[
                    this.agentGrids[0].grid
                ] = agentGridData.gHostTransData
                    ? agentGridData.gHostTransData
                    : [];
                this.agentMaintenanceGrid[
                    this.agentGrids[1].grid
                ] = agentGridData.gHostTransDispData || [];
                break;
            case "Operation":
                if (boundType === "out") {
                    this.agentMaintenanceGrid[
                        this.agentGrids[0].grid
                    ] = agentGridData.gHostTransData
                        ? agentGridData.gHostTransData
                        : [];
                } else {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                }
                break;
            case "SpecificCriteria":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSpecificCriteriaData ? agentGridData.stgSpecificCriteriaData : [];
                break;

            case "GtCalibration":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgGtCalRecordData ? agentGridData.stgGtCalRecordData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgGtCalResultData ? agentGridData.stgGtCalResultData : [];
                this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgGtCalStdUsedData ? agentGridData.stgGtCalStdUsedData : [];
                break;
            case "SNConfig":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSnConfigData ? agentGridData.stgSnConfigData : [];
                break;
            case "NC":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgNcHeaderData || [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgNcDetailData || [];
                this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgNcSerialData || [];
                break;
            case "Gage":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgGageMasterData ? agentGridData.stgGageMasterData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgGtTstStationData ? agentGridData.stgGtTstStationData : [];
                break;
            case "VendorApproval":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostVendorStatusData ? agentGridData.gHostVendorStatusData : [];
                break;
            case "Manufacturing":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                break;
            case "SNAssignOut":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostSerialAssignments ? agentGridData.gHostSerialAssignments : [];
                break;
            default:
                break;
        }
        this.agentGridDataBackup = angular.copy(this.agentMaintenanceGrid);
    }

    getAgentMaintenanceGridColumns(lang) {
        if (!this.queryData) {
            return;
        }
        let params = {
            "agentType":    this.queryData.agentType,
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "hostMrpType":  this.queryData.mrpType,
            "boundType":    this.getBoundType(),
        };
        let self = this;
        this.dataService.getAgentMaintenanceGridColumns(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.columns && data.data.columns.length > 0) {
                    let agentClasses = data.data.columns;
                    if (this.agentGrids.length == agentClasses.length) {
                        for (let i = 0; i < agentClasses.length; i++) {
                            agentClasses[i].forEach(column => {
                                let columnJson = {};
                                columnJson.alignment = 'center';
                                columnJson.dataField = column.columnName;
                                columnJson.dataType = column.dataType;
                                // columnJson.caption = column.caption;
                                columnJson.allowEditing = column.isEditable ? true : false;
                                if (!column.isEditable) {
                                    columnJson.cssClass = 'readonly';
                                }
                                columnJson.headerFilter = {
                                    "dataSource": {
                                        "load": function () {
                                            var uniquePriorities = [ ...new Set(self.agentMaintenanceGrid[self.agentGrids[i].grid].map(row => row[column.columnName])) ];
                                            var result = [];

                                            for (var j = 0; j < uniquePriorities.length; j++) {
                                                result.push({
                                                    "text":  uniquePriorities[j],
                                                    "value": [ column.columnName, "=", uniquePriorities[j] ]
                                                });
                                            }
                                            return result;
                                        }
                                    }
                                };
                                this.arrayOfGridColumns[this.agentGrids[i].grid].push(columnJson);
                            });
                        }
                        this.getAgentMaintenanceGridConfigs();
                    }
                }
            }
        });
    }

    getGridMaintenanceConfig(columns, agent) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = columns;
        let isParentGrid = this.agentParentGrids.findIndex(row => row.grid == agent);
        if (isParentGrid > -1) {
            gridConfig.bindingOptions = {};
            gridConfig.dataSource = this.paginatedGridDataSource[agent];
            gridConfig.remoteOperations = {
                "groupPaging": true
            };
        }
        gridConfig.scrolling = {
            "mode": 'none'
        };
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 50
        };
        gridConfig.pager = {
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 50, 100, 200 ],
            "showInfo":             true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly,
        };
        if (agent != this.agentGrids[0].grid) {
            gridConfig.columnChooser = {
                "visible": false,
                "enabled": false
            };
        }
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let self = this;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            if (agent === this.agentGrids[0].grid) {
                let columnChooserView = e.component.getView("columnChooserView");
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown", function (f) {
                        console.info('colum chooser open event');
                        self.initDragging(e.component, self);
                    });
                } else {
                    self.initDragging(e.component, self);
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.data.isEdited = true;
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    getBoundType() {
        let interfaceType = this.queryData && this.queryData.interfaceType ? this.queryData.interfaceType : "";
        if (interfaceType.includes("QATO")) {
            return "out";
        } else if (interfaceType.includes("TOQA")) {
            return "in";
        }
    }

    getAgentGridComponents() {
        let agentType = this.queryData ? this.queryData.agentType : "";
        this.agentMaintenanceGrid = {};
        this.agentGrids = [];
        this.agentParentGrids = [];
        this.gridAgentMaintenanceContainer = {};
        this.gridAgentMaintenanceConfig = {};
        this.paginatedGridDataSource = {};
        this.arrayOfGridColumns = {};
        this.agentGridDataBackup = {};
        this.boundType = this.getBoundType();
        let agent;
        switch (agentType) {
            case "ASL":
                agent = {
                    "grid": "asl"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].ASL;
                if (this.queryData.mrpType === "ORACLE") {
                    agent = {
                        "grid": "aslStatus"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.vari[0].ASL_STATUS;
                }
                break;
            case "BOM":
                agent = {
                    "grid": "bomUpper"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].BOM_UPPER;
                agent = {
                    "grid": "bomLower"
                };
                this.agentGrids.push(agent);
                this.agentMaintenanceGrid[agent.grid] = [];
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].BOM_LOWER;
                break;
            case "Commodity":
                agent = {
                    "grid": "commCode"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].COMMODITY_CODE;
                break;
            case "Contract":
                agent = {
                    "grid": "project"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].PROJECT;
                break;
            case "Customer":
                agent = {
                    "grid": "customer"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].CUSTOMER;
                agent = {
                    "grid": "customerSites"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].CUSTOMER_SITES;
                if (this.queryData.mrpType === "ORACLE" || this.queryData.mrpType === "TIPQA") {
                    agent = {
                        "grid": "customerSiteContacts"
                    };
                    this.agentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.vari[0].CUSTOMER_SITE_CONTACTS;
                }
                break;
            case "Department":
                agent = {
                    "grid": "department"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].DEPARTMENT;
                break;
            case "ItemMaster":
                agent = {
                    "grid": "itemMaster"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].ITEM_MASTER;
                break;
            case "Inventory":
                agent = {
                    "grid": "snTransactions"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].SERIAL_TRANSACTIONS;
                agent = {
                    "grid": "lotTransactions"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].LOT_TRANSACTIONS;
                break;
            case "Personnel":
                agent = {
                    "grid": "personnel"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].PERSONNEL;
                agent = {
                    "grid": "personnelBum"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].PERSONNEL_BUM;
                if (this.queryData.mrpType === "TIPQA") {
                    agent = {
                        "grid": "personnelBumJob"
                    };
                    this.agentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.vari[0].PERSONNEL_BUM_JOB;
                }
                break;
            case "POLine":
                agent = {
                    "grid": "poLineItem"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].PO_LINE_ITEM;
                agent = {
                    "grid": "poLineItemClause"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].PO_LINE_ITEM_CLAUSE;
                break;
            case "Receiver":
                agent = {
                    "grid": "receiver"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].RECEIVER;
                agent = {
                    "grid": "serialNum"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].SERIAL_NUMBER;
                if (this.queryData.mrpType === "TIPQA") {
                    agent = {
                        "grid": "receiverDates"
                    };
                    this.agentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.vari[0].RECEIVER_DATES;
                }
                break;
            case "ReceiverStock":
                agent = {
                    "grid": "receiverStock"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].RECEIVER_STOCK;
                break;
            case "RepairOrder":
                agent = {
                    "grid": "repairOrder"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].REPAIR_ORDER;
                break;
            case "SNAssign":
                agent = {
                    "grid": "snAssign"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].SN_TRANS_STAMP;
                break;
            case "Routing":
                agent = {
                    "grid": "operation"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].OPERATION;
                agent = {
                    "grid": "routing"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].ROUTING;
                break;
            case "SpecificCriteria":
                agent = {
                    "grid": "specificCriteria"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].SPECIFIC_CRITERIA;
                break;
            case "Vendor":
                agent = {
                    "grid": "vendor"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].VENDOR;
                agent = {
                    "grid": "vendorSites"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].VENDOR_SITES;
                break;
            case "WorkCenter":
                agent = {
                    "grid": "workCenter"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].WORK_CENTER;
                break;
            case "WorkOrder":
                agent = {
                    "grid": "workOrder"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].WORK_ORDER;
                agent = {
                    "grid": "workOrderRouteHeader"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].WORK_ORDER_ROUTE_HEADER;
                agent = {
                    "grid": "workOrderOperationSteps"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].WORK_ORDER_OPERATION_STEPS;
                agent = {
                    "grid": "operation"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].OPERATION;
                agent = {
                    "grid": "workOrderPickList"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].PICK_LIST;
                agent = {
                    "grid": "bomUpper"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].BOM_UPPER;
                agent = {
                    "grid": "bomLower"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].BOM_LOWER;
                break;
            case "ASLOut":
                agent = {
                    "grid": "vendorPartStatus"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].VENDOR_PART_STATUS;
                break;
            case "ReceiverOut":
                agent = {
                    "grid": "gHostTrans"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_TRANSACTION;
                agent = {
                    "grid": "gHostTransDisp"
                };
                this.agentGrids.push(agent);
                if (this.queryData.mrpType !== "DELTEK") {
                    this.agentParentGrids.push(agent);
                }
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_TRANSACTION_DISPLAY;
                break;
            case "MaterialTransactions":
                agent = {
                    "grid": "gHostTrans"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_TRANSACTION;
                agent = {
                    "grid": "gHostTransDisp"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_TRANSACTION_DISPLAY;
                break;
            case "Operation":
                if (this.boundType === "out") {
                    agent = {
                        "grid": "gHostTrans"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] =
                        this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.vari[0].HOST_TRANSACTION;
                } else {
                    agent = {
                        "grid": "operation"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] =
                        this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.vari[0].OPERATION;
                }
                break;
            case "GtCalibration":
                agent = {
                    "grid": "gtCalibration"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].GT_CAL_RECORD;
                agent = {
                    "grid": "gtCalibrationResult"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].GT_CAL_RESULT;
                agent = {
                    "grid": "gtCalibrationStdUsed"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].GT_CAL_STD_USED;
                break;
            case "SNConfig":
                agent = {
                    "grid": "snConfig"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].SN_CONFIG;
                break;
            case "NC":
                agent = {
                    "grid": "ncHeader"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HEADER;
                agent = {
                    "grid": "ncDetail"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].DETAIL;
                agent = {
                    "grid": "ncSerial"
                };
                this.agentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].SERIAL_NUMBER;
                break;
            case "Gage":
                agent = {
                    "grid": "gage"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].GAGE_MASTER;
                agent = {
                    "grid": "gtTstStation"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].GT_TST_STATION;
                break;
            case "VendorApproval":
                agent = {
                    "grid": "gHostVendorStatus"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_VENDOR_STATUS;
                break;
            case "Manufacturing":
                agent = {
                    "grid": "gHostTrans"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_TRANSACTION;
                break;
            case "SNAssignOut":
                agent = {
                    "grid": "gHostSerialAssignments"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].HOST_SERIAL_ASSIGNMENTS;
                break;
            default:
                break;
        }
    }

    getAgentMaintenanceGridConfigs() {
        for (let i = 0; i < this.agentGrids.length; i++) {
            this.gridAgentMaintenanceConfig[this.agentGrids[i].grid] = this.getGridMaintenanceConfig(this.arrayOfGridColumns[this.agentGrids[i].grid], this.agentGrids[i].grid);
        }
    }

    saveAgentGridMaintenanceData(fromResend, fromPurge) {
        let toBeSavedOrUpdatedRows = [];
        let saveRequest = {};
        if (fromResend || fromPurge) {
            if (this.domain.recordEdited) {
                let message = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
            let rows = dataGrid.getSelectedRowsData();
            let editedRows = this.agentMaintenanceGrid[this.agentGrids[i].grid].filter(row => row.isEdited);
            let rowsToValidate = (fromResend || fromPurge) ? rows : editedRows;
            let validationResult = this.getUpdatedRowsValidationResult(rowsToValidate);
            if (validationResult) {
                let warningMessage = this.vari[0].INVALID_DATA_AGENT_MAINTENANCE.replace('%type%', validationResult.type).replace('%value%', validationResult.value).replace('%data%', validationResult.validData);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            if (fromResend || fromPurge) {
                let updatedRows = [];
                for (let j = 0; j < rows.length; j++) {
                    if (fromResend && ((rows[j].rStatus && rows[j].rStatus == 'E')
                        || (rows[j].transtat && rows[j].transtat == 'E'))) {
                        if (rows[j].rStatus) {
                            rows[j].rStatus = 'A';
                        } else if (rows[j].transtat) {
                            rows[j].transtat = 'R';
                        }
                        updatedRows.push(rows[j]);
                    } else if (fromPurge && ((rows[j].rStatus && rows[j].rStatus == 'E')
                        || (rows[j].transtat && rows[j].transtat == 'E'))) {
                        if (rows[j].rStatus) {
                            rows[j].rStatus = 'D';
                        } else if (rows[j].transtat) {
                            rows[j].transtat = 'C';
                        }
                        updatedRows.push(rows[j]);
                    }
                }
                toBeSavedOrUpdatedRows.push(updatedRows);
            } else {
                toBeSavedOrUpdatedRows.push(editedRows);
            }
        }
        let boundType = this.getBoundType();
        switch (this.queryData.agentType) {
            case "ASL":
                saveRequest.stgAslData = toBeSavedOrUpdatedRows[0];
                if (this.queryData.mrpType === "ORACLE") {
                    saveRequest.stgAslStatusData = toBeSavedOrUpdatedRows[1];
                }
                break;
            case "BOM":
                saveRequest.stgBomUpperData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgBomLowerData = toBeSavedOrUpdatedRows[1];
                break;
            case "Commodity":
                saveRequest.stgCommCodeData = toBeSavedOrUpdatedRows[0];
                break;
            case "Contract":
                saveRequest.stgProjectData = toBeSavedOrUpdatedRows[0];
                break;
            case "Customer":
                saveRequest.stgCustomerData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgCustomerSitesData = toBeSavedOrUpdatedRows[1];
                if (this.queryData.mrpType === "ORACLE" || this.queryData.mrpType === "TIPQA") {
                    saveRequest.stgCustomerSiteContactsData = toBeSavedOrUpdatedRows[2];
                }
                break;
            case "Department":
                saveRequest.stgDepartmentsData = toBeSavedOrUpdatedRows[0];
                break;
            case "ItemMaster":
                saveRequest.stgItemMasterData = toBeSavedOrUpdatedRows[0];
                break;
            case "Inventory":
                saveRequest.stgSnTransactionsData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgLotTransactionsData = toBeSavedOrUpdatedRows[1];
                break;
            case "Personnel":
                saveRequest.stgPersonnelData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgPersonnelBumData = toBeSavedOrUpdatedRows[1];
                if (this.queryData.mrpType === "TIPQA") {
                    saveRequest.stgPersonnelBumJobData = toBeSavedOrUpdatedRows[2];
                }
                break;
            case "POLine":
                saveRequest.stgPoLineItemData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgPoLineItemClauseData = toBeSavedOrUpdatedRows[1];
                break;
            case "Receiver":
                saveRequest.stgReceiverData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgSerialNumData = toBeSavedOrUpdatedRows[1];
                if (this.queryData.mrpType === "TIPQA") {
                    saveRequest.stgReceiverDatesData = toBeSavedOrUpdatedRows[2];
                }
                break;
            case "RepairOrder":
                saveRequest.stgRepairOrderData = toBeSavedOrUpdatedRows[0];
                break;
            case "Routing":
                saveRequest.stgOperationData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgRouteCodeData = toBeSavedOrUpdatedRows[1];
                break;
            case "SNAssign":
                saveRequest.intSnTransStampData = toBeSavedOrUpdatedRows[0];
                break;
            case "Vendor":
                saveRequest.stgVendorData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgVendorSitesData = toBeSavedOrUpdatedRows[1];
                break;
            case "WorkCenter":
                saveRequest.stgWorkCenterData = toBeSavedOrUpdatedRows[0];
                break;
            case "WorkOrder":
                saveRequest.stgWorkOrderData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgWorkOrderRouteHeaderData = toBeSavedOrUpdatedRows[1];
                saveRequest.stgWorkOrderOperationSteps = toBeSavedOrUpdatedRows[2];
                saveRequest.stgOperationData = toBeSavedOrUpdatedRows[3];
                saveRequest.stgWoPickListData = toBeSavedOrUpdatedRows[4];
                saveRequest.stgBomUpperData = toBeSavedOrUpdatedRows[5];
                saveRequest.stgBomLowerData = toBeSavedOrUpdatedRows[6];
                break;
            case "ASLOut":
                saveRequest.gHostVendorPartStatusData = toBeSavedOrUpdatedRows[0];
                break;
            case "ReceiverOut":
                saveRequest.gHostTransData = toBeSavedOrUpdatedRows[0];
                saveRequest.gHostTransDispData = toBeSavedOrUpdatedRows[1];
                break;
            case "MaterialTransactions":
                saveRequest.gHostTransData = toBeSavedOrUpdatedRows[0];
                saveRequest.gHostTransDispData = toBeSavedOrUpdatedRows[1];
                break;
            case "Operation":
                if (boundType === "out") {
                    saveRequest.gHostTransData = toBeSavedOrUpdatedRows[0];
                } else {
                    saveRequest.stgOperationData = toBeSavedOrUpdatedRows[0];
                }
                break;
            case "ReceiverStock":
                saveRequest.stgReceiverStockData = toBeSavedOrUpdatedRows[0];
                break;
            case "SpecificCriteria":
                saveRequest.stgSpecificCriteriaData = toBeSavedOrUpdatedRows[0];
                break;
            case "GtCalibration":
                saveRequest.stgGtCalRecordData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgGtCalResultData = toBeSavedOrUpdatedRows[1];
                saveRequest.stgGtCalStdUsedData = toBeSavedOrUpdatedRows[2];
                break;
            case "SNConfig":
                saveRequest.stgSnConfigData = toBeSavedOrUpdatedRows[0];
                break;
            case "NC":
                saveRequest.stgNcHeaderData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgNcDetailData = toBeSavedOrUpdatedRows[1];
                saveRequest.stgNcSerialData = toBeSavedOrUpdatedRows[2];
                break;
            case "Gage":
                saveRequest.stgGageMasterData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgGtTstStationData = toBeSavedOrUpdatedRows[1];
                break;
            case "VendorApproval":
                saveRequest.gHostVendorStatusData = toBeSavedOrUpdatedRows[0];
                break;
            case "Manufacturing":
                saveRequest.gHostTransData = toBeSavedOrUpdatedRows[0];
                break;
            case "SNAssignOut":
                saveRequest.gHostSerialAssignments = toBeSavedOrUpdatedRows[0];
                break;
            default:
                break;
        }
        let params = {
            "savedOrUpdatedObj": saveRequest,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.domain.originalGridDataFromInterface.businessUnit
        };

        this.dataService.saveAgentMaintenanceGridData(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.getAgentMaintenanceGridData();
                this.domain.recordEdited = false;
            }
        });
    }

    cancelAgentGridMaintenanceEdits() {
        this.agentMaintenanceGrid = angular.copy(this.agentGridDataBackup);
        this.domain.recordEdited = false;
    }

    disableResendSelected() {
        let disableFlag = true;
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                rows.forEach(row => {
                    if ((row.rStatus && row.rStatus == 'E') ||
                        (row.transtat && row.transtat == 'E') ||
                        (row.rstatus && row.rstatus == 'E')
                    ) {
                        disableFlag = false;
                    }
                });
            }
            if (!disableFlag) {
                break;
            }
        }
        return disableFlag;
    }

    disablePurgeSelected() {
        let disableFlag = true;
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                rows.forEach(row => {
                    if ((row.rStatus && row.rStatus == 'E') ||
                        (row.transtat && row.transtat == 'E') ||
                        (row.rstatus && row.rstatus == 'E')) {
                        disableFlag = false;
                    }
                });
            }
            if (!disableFlag) {
                break;
            }
        }
        return disableFlag;
    }

    toggleShowPendingRecords() {
        this.showPendingRecords = !this.showPendingRecords;
        for (let i = 0; i < this.agentGrids.length; i++) {
            $("#" + this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]).dxDataGrid('instance').refresh();
        }
    }
    toggleShowSentRecords() {
        this.showSentRecords = !this.showSentRecords;
        for (let i = 0; i < this.agentGrids.length; i++) {
            $("#" + this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]).dxDataGrid('instance').refresh();
        }
    }
    toggleShowErrorRecords() {
        this.showErrorRecords = !this.showErrorRecords;
        for (let i = 0; i < this.agentGrids.length; i++) {
            $("#" + this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]).dxDataGrid('instance').refresh();
        }
    }

    getUpdatedRowsValidationResult(row) {
        let validRStatus = [ 'A', 'E', 'C' ];
        let validTranStat = [ 'R', 'E', 'C' ];
        if (row.length <= 0) {
            return null;
        }
        for (let j = 0; j < row.length; j++) {
            if (row[j].rStatus) {
                if (!validRStatus.includes(row[j].rStatus)) {
                    return {
                        "type":      'RStatus',
                        "value":     row[j].rStatus,
                        "validData": validRStatus
                    };
                }
            } else if (row[j].transtat) {
                if (!validTranStat.includes(row[j].transtat)) {
                    return {
                        "type":      'Transtat',
                        "value":     row[j].transtat,
                        "validData": validTranStat
                    };
                }
            }
        }
        return null;
    }

    initDragging(gridInstance, self) {
        $(".dx-treeview-node-container").find('.dx-treeview-node').draggable({
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":  function (event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow
                    .width($originalRow.width())
                    .addClass('drag-helper');
            }
        });

        $(".dx-treeview-node-container").find('.dx-treeview-node').droppable({
            "hoverClass": 'column-chooser-drop-hover',
            "drop":       function (event, ui) {
                gridInstance.beginUpdate();
                let columnChooserView = gridInstance.getView("columnChooserView");
                let visibleColumns = columnChooserView._columnsController._columns;
                let draggingRowKey = self.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
                let targetRowKey = self.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = gridInstance.columnOption(ui.draggable.data("itemId"));
                let targetColumn = gridInstance.columnOption($(event.target).data("itemId"));

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
                var moveTo = angular.copy(visibleColumns[targetColumn.visibleIndex]);
                for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
                    if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        visibleColumns[dataIndex].visibleIndex = updatedIndex;
                    }
                }
                visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
                visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
                let allOptions = gridInstance.option();
                allOptions.customizeColumns(visibleColumns, true);
                columnChooserView._updateList(true);
                gridInstance.option("columns", visibleColumns);

                gridInstance.endUpdate();

                gridInstance.refresh();
            }
        });
    }

    getColumnIndex(columns, dataIndex) {
        for (let i = 0; i < columns.length; i++) {
            if (columns[i].index == dataIndex) {
                return i;
            }
        }
    }

    processGridData(data) {
        let allStageTableNames = Object.keys(data);
        let stgTablesForCurrentAgent = [];
        allStageTableNames.forEach(element => {
            if (data[element] != null) {
                stgTablesForCurrentAgent.push({
                    "tableName": element,
                    "tableData": data[element]
                });
            }
        });
        stgTablesForCurrentAgent.forEach(table => {
            table.tableData.forEach(record => {
                if (record.rStatus) {
                    record.agentStat = record.rStatus === 'E' ? 'FAILURE' : 'SUCCESS';
                } else if (record.transtat) {
                    record.agentStat = record.transtat === 'E' ? 'FAILURE' : 'SUCCESS';
                }
            });
            data[table.tableName] = table.tableData;
        });
        return data;
    }

    initializeGridPaginatedDataSource() {
        for (let i = 0; i < this.agentParentGrids.length; i++) {
            this.paginatedGridDataSource[this.agentParentGrids[i].grid] = new DevExpress.data.CustomStore({
                "load": (loadOptions) => {
                    let params = {};
                    if (loadOptions.skip == 0 || loadOptions.skip) {
                        params.skipRows = loadOptions.skip;
                    }
                    if (loadOptions.take == 0 || loadOptions.take != null) {
                        params.takeRows = loadOptions.take;
                    }
                    if (loadOptions.sort) {
                        params.sortOptions = loadOptions.sort;
                    }
                    if (loadOptions.filter && loadOptions.filter.length > 0) {
                        let filterOptions = [];
                        this.prepareFilterOptionsList(loadOptions.filter, filterOptions, this.agentParentGrids[i].grid);
                        params.filterOptions = filterOptions;
                    }
                    params.parentTable = this.agentParentGrids[i].grid;
                    if (this.objectIsEmpty(this.queryData)) {
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    }
                    if (loadOptions.requireTotalCount) {  // force load
                        params.requireTotalCount = true;
                        return this.getPaginatedAgentMaintenanceGridData(params);
                    }
                }
            });
        }
    }

    getPaginatedAgentMaintenanceGridData(paginateParams) {
        let filteredStatuses = [];
        if (this.showPendingRecords) {
            if (this.boundType == "in") {
                filteredStatuses.push('A');
            } else if (this.boundType == "out") {
                filteredStatuses.push('R');
            }
        }
        if (this.showErrorRecords) {
            filteredStatuses.push('E');
        }
        if (this.showSentRecords) {
            if (this.queryData.agentType === "SNAssign") {
                filteredStatuses.push('D');
            } else {
                filteredStatuses.push('C');
            }
        }
        let params = {
            ...paginateParams,
            "agentType":        this.queryData ? this.queryData.agentType : "",
            "hostMrpType":      this.queryData.mrpType,
            "filteredStatuses": filteredStatuses,
            "boundType":        this.boundType,
            "businessUnit":     this.domain.originalGridDataFromInterface.businessUnit
        };
        return this.dataService.getAgentMaintenanceGridData(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return {
                    "data":       [],
                    "totalCount": 0
                };
            } else {
                if (data.data.gridData) {
                    this.domain.recordEdited = false;
                    let agentGridData = this.processGridData(data.data.gridData);
                    return {
                        "data":       this.distributePaginatedAgentGridData(agentGridData, params.parentTable),
                        "totalCount": data.data.totalCount
                    };
                }
            }
        });
    }

    distributePaginatedAgentGridData(agentGridData, parentTable) {
        let agentType = this.queryData.agentType;
        let boundType = this.getBoundType();
        switch (agentType) {
            case "ASL":
                if (parentTable == 'asl') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgAslData ? agentGridData.stgAslData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'aslStatus' && this.queryData.mrpType === "ORACLE") {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgAslStatusData ? agentGridData.stgAslStatusData : [];
                    return agentGridData.stgAslStatusData ? agentGridData.stgAslStatusData : [];
                }
                break;
            case "BOM":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgBomUpperData ? agentGridData.stgBomUpperData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgBomLowerData ?
                    agentGridData.stgBomLowerData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Commodity":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgCommCodeData ? agentGridData.stgCommCodeData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Contract":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgProjectData ? agentGridData.stgProjectData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Customer":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgCustomerData ? agentGridData.stgCustomerData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgCustomerSitesData ? agentGridData.stgCustomerSitesData : [];
                if (this.queryData.mrpType === "ORACLE" || this.queryData.mrpType === "TIPQA") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgCustomerSiteContactsData ? agentGridData.stgCustomerSiteContactsData : [];
                }
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Department":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgDepartmentsData ? agentGridData.stgDepartmentsData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "ItemMaster":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgItemMasterData ? agentGridData.stgItemMasterData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Personnel":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgPersonnelData ? agentGridData.stgPersonnelData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgPersonnelBumData ? agentGridData.stgPersonnelBumData : [];
                if (this.queryData.mrpType === "TIPQA") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgPersonnelBumJobData ? agentGridData.stgPersonnelBumJobData : [];
                }
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "POLine":
                if (parentTable == 'poLineItem') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgPoLineItemData ? agentGridData.stgPoLineItemData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'aslStatus') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgPoLineItemClauseData ? agentGridData.stgPoLineItemClauseData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "Inventory":
                if (parentTable == 'poLineItemClause') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSnTransactionsData ? agentGridData.stgSnTransactionsData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'lotTransactions' && this.queryData.mrpType === "ORACLE") {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgLotTransactionsData ? agentGridData.stgLotTransactionsData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "Receiver":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgReceiverData ? agentGridData.stgReceiverData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgSerialNumData ? agentGridData.stgSerialNumData : [];
                if (this.queryData.mrpType === "TIPQA") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgReceiverDatesData ? agentGridData.stgReceiverDatesData : [];
                }
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "ReceiverStock":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgReceiverStockData ? agentGridData.stgReceiverStockData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "RepairOrder":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgRepairOrderData ? agentGridData.stgRepairOrderData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Routing":
                if (parentTable == 'operation') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'routing') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgRouteCodeData ? agentGridData.stgRouteCodeData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "SNAssign":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.intSnTransStampData ? agentGridData.intSnTransStampData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Vendor":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgVendorData ? agentGridData.stgVendorData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgVendorSitesData ? agentGridData.stgVendorSitesData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "WorkCenter":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgWorkCenterData ? agentGridData.stgWorkCenterData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "WorkOrder":
                if (parentTable == 'workOrder') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgWorkOrderData ? agentGridData.stgWorkOrderData : [];
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgWorkOrderRouteHeaderData ? agentGridData.stgWorkOrderRouteHeaderData : [];
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgWorkOrderOperationSteps ? agentGridData.stgWorkOrderOperationSteps : [];
                    this.agentMaintenanceGrid[this.agentGrids[4].grid] = agentGridData.stgWoPickListData ? agentGridData.stgWoPickListData : [];
                    this.agentMaintenanceGrid[this.agentGrids[5].grid] = agentGridData.stgBomUpperData ? agentGridData.stgBomUpperData : [];
                    this.agentMaintenanceGrid[this.agentGrids[6].grid] = agentGridData.stgBomLowerData ? agentGridData.stgBomLowerData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'operation') {
                    this.agentMaintenanceGrid[this.agentGrids[3].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[3].grid];
                }
                break;
            case "ASLOut":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostVendorPartStatusData ? agentGridData.gHostVendorPartStatusData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "ReceiverOut":
                if (parentTable == 'gHostTrans') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                    if (this.queryData.mrpType === "DELTEK") {
                        this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.gHostTransDispData ? agentGridData.gHostTransDispData : [];
                    }
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (this.queryData.mrpType !== "DELTEK" && parentTable == 'gHostTransDisp') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.gHostTransDispData ? agentGridData.gHostTransDispData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "MaterialTransactions":
                if (parentTable == 'gHostTrans') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'gHostTransDisp') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.gHostTransDispData ? agentGridData.gHostTransDispData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "Operation":
                if (boundType === "out") {
                    this.agentMaintenanceGrid[
                        this.agentGrids[0].grid
                    ] = agentGridData.gHostTransData
                        ? agentGridData.gHostTransData
                        : [];
                } else {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                }
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "SpecificCriteria":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSpecificCriteriaData ? agentGridData.stgSpecificCriteriaData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "GtCalibration":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgGtCalRecordData ? agentGridData.stgGtCalRecordData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgGtCalResultData ? agentGridData.stgGtCalResultData : [];
                this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgGtCalStdUsedData ? agentGridData.stgGtCalStdUsedData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "SNConfig":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSnConfigData ? agentGridData.stgSnConfigData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "NC":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgNcHeaderData || [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgNcDetailData || [];
                this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgNcSerialData || [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Gage":
                if (parentTable == 'gage') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgGageMasterData ? agentGridData.stgGageMasterData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentTable == 'gtTstStation') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgGtTstStationData ? agentGridData.stgGtTstStationData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "VendorApproval":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostVendorStatusData ? agentGridData.gHostVendorStatusData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Manufacturing":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "SNAssignOut":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostSerialAssignments ? agentGridData.gHostSerialAssignments : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            default:
                break;
        }
        this.agentGridDataBackup = angular.copy(this.agentMaintenanceGrid);
        return [];
    }

    prepareFilterOptionsList(gridFilters, filterOptionsList, agentGrid) {
        if (gridFilters[1] !== "and" && gridFilters[1] !== "or") {
            if (filterOptionsList.length > 0) {
                let index = filterOptionsList.findIndex(row => (row.fieldName == gridFilters[0] &&
                    row.filterType == gridFilters[1]));
                if (index > -1) {
                    this.addFilterValue(filterOptionsList[index], gridFilters[2]);
                    return;
                }
            }
            let newFilter = {
                "fieldName":  gridFilters[0],
                "filterType": gridFilters[1]
            };
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[agentGrid]);
            newFilter.filterDataType = dataGrid.columnOption(gridFilters[0], "dataType");
            this.addFilterValue(newFilter, gridFilters[2]);
            filterOptionsList.push(newFilter);
            return;
        } else {
            this.prepareFilterOptionsList(gridFilters[0], filterOptionsList, agentGrid);
            let tempFilters = gridFilters.length > 3 ? gridFilters.slice(2, gridFilters.length) : gridFilters[2];
            this.prepareFilterOptionsList(tempFilters, filterOptionsList, agentGrid);
        }
    }

    addFilterValue(filterOption, value) {
        switch (filterOption.filterDataType) {
            case "string":
                filterOption.stringValues = filterOption.stringValues ? filterOption.stringValues : [];
                filterOption.stringValues.push(value);
                break;
            case "number":
                filterOption.numberValues = filterOption.numberValues ? filterOption.numberValues : [];
                filterOption.numberValues.push(value);
                break;
            case "date":
                filterOption.dateValues = filterOption.dateValues ? filterOption.dateValues : [];
                filterOption.dateValues.push(value);
                break;
        }
    }
}

export default maintainenceController;
