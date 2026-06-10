import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { MaintainenceService } from "../../accessControl/businessUnitSetup/businessUnitCronSchedular/businessUnitLaborDataSync/maintainence/maintainence.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { ConfigurationInterfaceDomain } from "../configurationInterface.domain";
import { ConfigurationInterfaceService } from "../configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "../configurationInterfaceCommon.controller";
import * as lodash from 'lodash';
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import $log from 'hlog';
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { GetAgentMaintenanceGridColumnsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridColumnsRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import CustomStore from "devextreme/data/custom_store";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GetAgentMaintenanceGridDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridDataRequestDTO.model";
import { SaveAgentGridMaintenanceDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveAgentGridMaintenanceDataRequestDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import dxDataGrid from "devextreme/ui/data_grid";
import { GetAgentMaintenanceGridGenericDataDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridGenericDataDTO.model";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";

@Component({
    selector: 'maintainence',
    templateUrl: './maintainence.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class MaintainenceComponent extends ConfigurationInterfaceCommonController implements OnInit, AfterViewInit, OnDestroy {

    queryData: AgentInfoDTO;
    interfaceServer: string[];
    maintainencedTypes: string[];
    daysList: string[];
    monthList: number[];
    gridLabel: Map<string,string>;
    totalCountList: Map<string, number>;
    allSelected: boolean;
    preventAutoSelectAll = false;
    editedGridRows: Map<string,number>;
    agentStatFilter: {fieldName: string, filterType: string}[];
    showPendingRecords: boolean;
    agentStatSort: any;
    showSentRecords: boolean;
    showErrorRecords: boolean;
    showAllRecords: boolean;
    basicGridContainerName: string;
    arrayOfGridColumns: Map<String,any>;
    agentGrids: {grid: string}[];
    agentParentGrids: {grid: string}[];
    childOnlyList: {grid: string}[];
    paginatedGridDataSource: Map<string, CustomStore>;
    agentMaintenanceGrid: Map<string,any>;
    gridAgentMaintenanceContainer: Map<string,string>;
    gridAgentMaintenanceConfig: Map<string, TipGridConfig<any> >;
    gridAgentMaintenanceHelper: Map<string, GridHelper>;
    boundType: string;
    editedNow: boolean;
    isExporting: boolean = false;

    @ViewChildren("maintainenceGrid") gridComponents: QueryList<GridComponent>;

    constructor(private maintainenceService: MaintainenceService, public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService, configurationInterfaceService: ConfigurationInterfaceService, router: Router) {
        super("maintainence",configurationInterfaceService,  domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'maintainence', (data) => {
            this.queryData = data as AgentInfoDTO;
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.tipSharedService.messageDialogBoxService.show(this.lang().YOU_HAVE_EDITED_A_HOST_INTEGRATION_RECORD, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        let promises = [];
                        let gridComponentList = this.gridComponents.toArray();
                        for (let i = 0; i < this.agentGrids.length; i++) {
                            let dataGrid = gridComponentList[i].getGridInstance();
                            let promise = dataGrid.saveEditData();
                            promises.push(promise);
                        }
                        Promise.all(promises).then(data => {
                            this.saveAgentGridMaintenanceData(false, false);
                        });
                    }
                });
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.cancelAgentGridMaintenanceEdits();
        });
    }

    ngAfterViewInit(): void {
        this.initializeGridPaginatedDataSource();
        this.getAgentMaintenanceGridColumns();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {

        this.interfaceServer = [];
        this.maintainencedTypes = [ "", "Minutes", "Hours", 'Daily', 'Weekly', 'Monthly' ];
        this.daysList = [ "", "MON", "TUE", 'WED', 'THURS', 'FRI', 'SAT', 'SUN' ];
        this.monthList = [ 0, 1, 2, 3, 4, 5, 6, 7 ];
        this.queryData = {};
        this.gridLabel = new Map();
        this.totalCountList = new Map();
        this.allSelected = false;
        this.editedGridRows = new Map();
        this.getActiveRecords();
        let stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (stateParams.agentData) {
            this.queryData = stateParams.agentData;
            console.log(JSON.stringify(this.queryData));
        } else if (!objectIsEmpty(this.domain.currentSelectedAgent)) {
            // Bug 2446457: tab [routerLink] navigations don't pass state — fall back to domain
            this.queryData = lodash.cloneDeep(this.domain.currentSelectedAgent);
        }

        this.agentStatFilter = [];
        this.agentStatSort = null;

        this.showPendingRecords = false;
        this.showSentRecords = false;
        this.showErrorRecords = true;
        this.showAllRecords = false;
        this.basicGridContainerName = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_MAINTENANCE_CONTAINER;
        this.getAgentGridComponents();

    }

    getActiveRecords() {
        this.getServerInfo();
    }

    getServerInfo() {
        this.maintainenceService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.interfaceServer = data.agentServers;
            } else {
                this.interfaceServer = [];
            }

        });
    }

    getAgentMaintenanceGridColumns() {
        if (!this.queryData) {
            return;
        }
        let params: GetAgentMaintenanceGridColumnsRequestDTO = {
            "agentType":    this.queryData.agentType,
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "hostMrpType":  this.queryData.mrpType,
            "boundType":    this.getBoundType(),
        };

        this.maintainenceService.getAgentMaintenanceGridColumns(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.columns && data.columns.length > 0) {
                    let agentClasses = data.columns;
                    if (this.agentGrids.length == agentClasses.length) {
                        for (let i = 0; i < agentClasses.length; i++) {
                            agentClasses[i].forEach(column => {
                                let columnJson: TipGridColumn = {};
                                columnJson.alignment = 'center';
                                if (column.columnName == 'VNumber') {
                                    column.columnName = 'vnumber';
                                }
                                if (column.columnName == 'VName') {
                                    column.columnName = 'vname';
                                }
                                if (column.columnName == 'VType') {
                                    column.columnName = 'vtype';
                                }
                                columnJson.dataField = column.columnName;
                                columnJson.dataType = column.dataType;
                                // columnJson.caption = column.caption;
                                columnJson.allowEditing = column.isEditable ? true : false;
                                if (!column.isEditable) {
                                    columnJson.cssClass = 'readonly';
                                }

                                columnJson.headerFilter = {
                                    "dataSource":  new CustomStore({
                                        "load": (loadOptions) => {
                                            let uniquePriorities = [ ...new Set(this.agentMaintenanceGrid[this.agentGrids[i].grid].map(row => row[column.columnName])) ];
                                            let result = [];
                                            uniquePriorities.forEach((uniquePriority: any) => {
                                                let text = uniquePriority ? columnJson.dataType == "date" ? dateToFrmtDate(uniquePriority) : uniquePriority : "(Blanks)";
                                                let existIndex = result.findIndex(element => element.text === text);
                                                let shouldFilter = columnJson.dataType != "date" && uniquePriority && loadOptions.searchValue &&
                                                !uniquePriority.toString().toLowerCase().includes(loadOptions.searchValue.toLowerCase());
                                                if (existIndex == -1 && !shouldFilter) {
                                                    let value = (columnJson.dataType == "date" && text != "(Blanks)") ? new Date(uniquePriority) : uniquePriority;
                                                    result.push({
                                                        "text": text,
                                                        "value": value
                                                    });
                                                }
                                            });

                                            return Promise.resolve(result);
                                        }
                                    })
                                }
                                this.arrayOfGridColumns[this.agentGrids[i].grid].push(columnJson);
                            });
                        }
                        this.getAgentMaintenanceGridConfigs();
                    }
                }
            }
        });
    }

    getGridMaintenanceConfig(columns: any, agent: string) {

        let gridConfig = GridComponent.getGridDefaultConfig(this.basicGridContainerName + agent);
        gridConfig.columns = columns;
        let parentGridIndex = this.agentParentGrids.findIndex(row => row.grid == agent);
        if (parentGridIndex > -1) {

            gridConfig.dataSource = this.paginatedGridDataSource[agent];
            gridConfig.remoteOperations = {
                "groupPaging": true
            };
        }
        gridConfig.scrolling.mode = 'virtual';
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 50
        };
        gridConfig.pager = {
            "visible": true,
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 50, 100, 200 ],
            "showInfo":             true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly && !this.domain.disableAgent,
        };
        if (agent != this.agentGrids[0].grid) {
            gridConfig.columnChooser = {
                // "visible": false, to do
                "enabled": false
            };
        }
        gridConfig.selection = {
            "mode": 'multiple',
            "allowSelectAll": true,
            "showCheckBoxesMode": 'always',
            "selectAllMode": 'page'
        };

        gridConfig.onCellClick = ( e ) => {
            if (this.editedGridRows.get(agent) != null) {
                let index = this.editedGridRows.get(agent)
                if (index !== e.rowIndex) {
                    e.component.selectRowsByIndexes([index]);
                    let message = this.lang().PLEASE_SAVE_OR_CANCEL_ROW_CHANGES_FOR_HOST_RECORD;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            } else {
              if(e.column.dataField) {
                e.component.selectRowsByIndexes([e.rowIndex]);
              }
            }

        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let index = this.agentMaintenanceGrid[agent].indexOf(e.data);
            let editedIndex = this.editedGridRows.get(agent);
            if (editedIndex != null && editedIndex != index) {
                e.cancel = true;
                e.component.selectRowsByIndexes( [editedIndex] );
            } else if(editedIndex == null) {
                e.component.selectRows([e.data], false);
            }
        };
        gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            if (agent === this.agentGrids[0].grid) {
                let columnChooserView = (e.component as any).getView("columnChooserView"); // to do
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown",  (f) => {
                        console.info('colum chooser open event');
                        this.initDragging(e.component);
                    });
                } else {
                    this.initDragging(e.component);
                }
            }
        };
        if (parentGridIndex === -1) {
            gridConfig.onRowUpdated = (e) => {
                e.data.isEdited = true;
                this.domain.recordEdited = true;
            };
        }

        gridConfig.stateStoring = this.gridAgentMaintenanceHelper[agent].initGridStateStoring();
        gridConfig.toolbar = this.gridAgentMaintenanceHelper[agent].getToolBarConfig(gridConfig.columns);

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
        this.agentMaintenanceGrid = new Map();
        this.agentGrids = [];
        this.agentParentGrids = [];
        this.childOnlyList = [];
        this.gridAgentMaintenanceContainer = new Map();
        this.gridAgentMaintenanceConfig = new Map();
        this.gridAgentMaintenanceHelper = new Map();
        this.paginatedGridDataSource = new Map();
        this.arrayOfGridColumns = new Map();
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
                this.gridLabel[agent.grid] = this.lang().ASL;
                if (this.queryData.mrpType === "ORACLE") {
                    agent = {
                        "grid": "aslStatus"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().ASL_STATUS;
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
                this.gridLabel[agent.grid] = this.lang().BOM_UPPER;
                agent = {
                    "grid": "bomLower"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.agentMaintenanceGrid[agent.grid] = [];
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().BOM_LOWER;
                break;
            case "Commodity":
                agent = {
                    "grid": "commCode"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().COMMODITY_CODE;
                break;
            case "Contract":
            case "Project":
                agent = {
                    "grid": "project"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().PROJECT;
                break;
            case "Customer":
                agent = {
                    "grid": "customer"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().CUSTOMER;
                agent = {
                    "grid": "customerSites"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().CUSTOMER_SITES;
                if (this.queryData.mrpType !== "DELTEK") {
                    agent = {
                        "grid": "customerSiteContacts"
                    };
                    this.agentGrids.push(agent);
                    this.childOnlyList.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().CUSTOMER_SITE_CONTACTS;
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
                this.gridLabel[agent.grid] = this.lang().DEPARTMENT;
                break;
            case "ItemMaster":
                agent = {
                    "grid": "itemMaster"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().ITEM_MASTER;
                if (!(this.queryData.mrpType === "ORACLE")) {
                    agent = {
                        "grid": "altItem"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().ALTERNATE_ITEM;
                }

                break;
            case "Inventory":
                agent = {
                    "grid": "inventory"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().INVENTORY;
                break;
            case "Personnel":
                agent = {
                    "grid": "personnel"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().PERSONNEL;
                agent = {
                    "grid": "personnelBum"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().PERSONNEL_BUM;
                if (this.queryData.mrpType === "TIPQA" || this.queryData.mrpType === "SAP") {
                    agent = {
                        "grid": "personnelBumJob"
                    };
                    this.agentGrids.push(agent);
                    this.childOnlyList.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().PERSONNEL_BUM_JOB;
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
                this.gridLabel[agent.grid] = this.lang().PO_LINE_ITEM;
                if (!(this.queryData.mrpType === "SAP")) {
                    agent = {
                        "grid": "poLineItemClause"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().PO_LINE_ITEM_CLAUSE;
                }
                break;
            case "Receiver":
                agent = {
                    "grid": "receiver"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().RECEIVER;
                agent = {
                    "grid": "serialNum"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().TRACEABLE_ELEMENTS;
                if (this.queryData.mrpType === "TIPQA" || this.queryData.mrpType === "SAP") {
                    agent = {
                        "grid": "receiverDates"
                    };
                    this.agentGrids.push(agent);
                    this.childOnlyList.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().RECEIVER_DATES;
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
                this.gridLabel[agent.grid] = this.lang().RECEIVER_STOCK;
                break;
            case "RepairOrder":
                agent = {
                    "grid": "repairOrder"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().REPAIR_ORDER;
                break;
            case "SNAssign":
                agent = {
                    "grid": "snAssign"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().SN_TRANS_STAMP;
                break;
            case "Routing":
                agent = {
                    "grid": "routing"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().ROUTING;
                agent = {
                    "grid": "operation"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().OPERATION;
                break;
            case "SpecificCriteria":
                agent = {
                    "grid": "specificCriteria"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().SPECIFIC_CRITERIA;
                break;
            case "Vendor":
                agent = {
                    "grid": "vendor"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().VENDOR;
                agent = {
                    "grid": "vendorSites"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().VENDOR_SITES;
                break;
            case "WorkCenter":
                agent = {
                    "grid": "workCenter"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().WORK_CENTER;
                break;
            case "WorkOrder":
                agent = {
                    "grid": "workOrder"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().WORK_ORDER;
                agent = {
                    "grid": "workOrderRouteHeader"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().WORK_ORDER_ROUTE_HEADER;
                agent = {
                    "grid": "workOrderOperationSteps"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().WORK_ORDER_OPERATION_STEPS;
                agent = {
                    "grid": "operation"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().OPERATION;
                agent = {
                    "grid": "workOrderPickList"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().PICK_LIST;
                agent = {
                    "grid": "bomUpper"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().BOM_UPPER;
                agent = {
                    "grid": "bomLower"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().BOM_LOWER;
                break;
            case "ASLOut":
                agent = {
                    "grid": "vendorPartStatus"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().VENDOR_PART_STATUS;
                break;
            case "ReceiverOut":
                agent = {
                    "grid": "gHostTrans"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_TRANSACTION;
                agent = {
                    "grid": "gHostTransDisp"
                };
                this.agentGrids.push(agent);
                if (this.queryData.mrpType !== "DELTEK") {
                    this.agentParentGrids.push(agent);
                } else {
                    this.childOnlyList.push(agent);
                }
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_TRANSACTION_DISPLAY;
                break;
            case "MaterialTransactions":
                agent = {
                    "grid": "gHostTrans"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_TRANSACTION;
                agent = {
                    "grid": "gHostTransDisp"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_TRANSACTION_DISPLAY;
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
                    this.gridLabel[agent.grid] = this.lang().HOST_TRANSACTION;
                } else {
                    agent = {
                        "grid": "operation"
                    };
                    this.agentGrids.push(agent);
                    this.agentParentGrids.push(agent);
                    this.gridAgentMaintenanceContainer[agent.grid] =
                        this.basicGridContainerName + agent.grid;
                    this.arrayOfGridColumns[agent.grid] = [];
                    this.gridLabel[agent.grid] = this.lang().OPERATION;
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
                this.gridLabel[agent.grid] = this.lang().GT_CAL_RECORD;
                agent = {
                    "grid": "gtCalibrationResult"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().GT_CAL_RESULT;
                agent = {
                    "grid": "gtCalibrationStdUsed"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().GT_CAL_STD_USED;
                break;
            case "SNConfig":
                agent = {
                    "grid": "snConfig"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().SN_CONFIG;
                break;
            case "NC":
                agent = {
                    "grid": "ncHeader"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HEADER;
                agent = {
                    "grid": "ncDetail"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().DETAIL;
                agent = {
                    "grid": "ncSerial"
                };
                this.agentGrids.push(agent);
                this.childOnlyList.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().SERIAL_NUMBER;
                break;
            case "Gage":
                agent = {
                    "grid": "gage"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().GAGE_MASTER;
                agent = {
                    "grid": "gtTstStation"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().GT_TST_STATION;
                break;
            case "VendorApproval":
                agent = {
                    "grid": "gHostVendorStatus"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_VENDOR_STATUS;
                break;
            case "Manufacturing":
                agent = {
                    "grid": "gHostTrans"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_TRANSACTION;
                break;
            case "SNAssignOut":
                agent = {
                    "grid": "gHostSerialAssignments"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().HOST_SERIAL_ASSIGNMENTS;
                break;
            case "POClause":
                agent = {
                    "grid": "poClause"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.lang().PO_CLAUSE;
                break;
            default:
                break;
        }
    }

    getAgentMaintenanceGridConfigs() {
        let gridComponentList = this.gridComponents.toArray();
        for (let i = 0; i < this.agentGrids.length; i++) {
            this.gridAgentMaintenanceHelper[this.agentGrids[i].grid] = new GridHelper(
                this.angularDataService,
                this.gridAgentMaintenanceContainer[this.agentGrids[i].grid],
                this.basicGridContainerName + this.agentGrids[i].grid,
                gridComponentList[i].getGridInstance()
            );
            this.gridAgentMaintenanceConfig[this.agentGrids[i].grid] = this.getGridMaintenanceConfig(this.arrayOfGridColumns[this.agentGrids[i].grid], this.agentGrids[i].grid);
        }
    }

    saveAgentGridMaintenanceData(fromResend: boolean, fromPurge: boolean) {
        let toBeSavedOrUpdatedRows = [];
        let saveRequest: any = {};
        if(fromPurge) {
            hideModal("#purgeSelectedModal");
        }
        if (fromResend || fromPurge) {
            if (this.domain.recordEdited) {
                let message = this.lang().PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        let gridComponentList = this.gridComponents.toArray();

        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = gridComponentList[i].getGridInstance();
            let rows = dataGrid.getSelectedRowsData();
            let editedRows = this.agentMaintenanceGrid[this.agentGrids[i].grid].filter(row => row.isEdited);
            let rowsToValidate = (fromResend || fromPurge) ? rows : editedRows;
            let validationResult = this.getUpdatedRowsValidationResult(rowsToValidate);
            if (validationResult) {
                let warningMessage = this.lang().INVALID_DATA_AGENT_MAINTENANCE.replace('%type%', validationResult.type).replace('%value%', validationResult.value).replace('%data%', validationResult.validData);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    } else if (fromPurge) {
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
        saveRequest = this.populateRequestDataWithSelectedRows(toBeSavedOrUpdatedRows, boundType);

        let params: SaveAgentGridMaintenanceDataRequestDTO = {
            "savedOrUpdatedObj": saveRequest,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.domain.originalGridDataFromInterface.businessUnit
        };

        this.maintainenceService.saveAgentMaintenanceGridData(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.preventAutoSelectAll = true;
                this.refreshGrids();
                this.domain.recordEdited = false;
                this.editedGridRows.clear();
            }
        });
    }

    cancelAgentGridMaintenanceEdits() {
        this.refreshGrids();
        this.domain.recordEdited = false;
        this.editedGridRows.clear();
    }

    disableResendSelected() {
        if(!this.gridComponents) {
            return;
        }
        let disableFlag = true;
        let gridComponentList = this.gridComponents.toArray();
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = gridComponentList[i].getGridInstance();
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
        if(!this.gridComponents) {
            return;
        }
        let disableFlag = true;
        let gridComponentList = this.gridComponents.toArray();
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = gridComponentList[i].getGridInstance();
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                disableFlag = false;
            }
            if (!disableFlag) {
                break;
            }
        }
        return disableFlag;
    }

    isCurrentAgentOutbound(): boolean {
        const interfaceType = this.domain.currentSelectedAgent?.interfaceType;
        const outboundInterfaceTypes = ['QATOD365', 'QATODELTEK', 'QATOINFOR', 'QATOMSDAX', 'QATOORACLE', 'QATOSAP'];
        return outboundInterfaceTypes.includes(interfaceType) || false;
    }

    toggleShowPendingRecords(): void {
        this.showPendingRecords = !this.showPendingRecords;
        this.turnShowAllOff(this.showPendingRecords);
        this.refreshGrids();
    }

    toggleShowSentRecords(): void {
        this.showSentRecords = !this.showSentRecords;
        this.turnShowAllOff(this.showSentRecords);
        this.refreshGrids();
    }

    toggleShowErrorRecords(): void {
        this.showErrorRecords = !this.showErrorRecords;
        this.turnShowAllOff(this.showErrorRecords);
        this.refreshGrids();
    }

    toggleShowAllRecords(): void {
        this.showAllRecords = !this.showAllRecords;
        this.turnFiltersOffWhenShowAllIsOn();
        this.refreshGrids();
    }

    turnShowAllOff(isFilteringOn: boolean): void {
        if (isFilteringOn) {
            this.showAllRecords = false;
        }
    }

    turnFiltersOffWhenShowAllIsOn(): void {
        if(this.showAllRecords) {
            this.showPendingRecords = false;
            this.showSentRecords = false;
            this.showErrorRecords = false;
        }
    }

    getUpdatedRowsValidationResult(row: any) {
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

    initDragging(gridInstance: dxDataGrid) {
        ($(".dx-treeview-node-container").find('.dx-treeview-node') as any).draggable({
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":  (event, ui) => {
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

        ($(".dx-treeview-node-container").find('.dx-treeview-node')as any).droppable({
            "hoverClass": 'column-chooser-drop-hover',
            "drop":    (event, ui) => {
                gridInstance.beginUpdate();
                let columnChooserView = (gridInstance as any).getView("columnChooserView");
                let visibleColumns = columnChooserView._columnsController._columns;
                let draggingRowKey = this.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
                let targetRowKey = this.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = gridInstance.columnOption(ui.draggable.data("itemId"));
                let targetColumn = gridInstance.columnOption($(event.target).data("itemId"));

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
                var moveTo = lodash.cloneDeep(visibleColumns[targetColumn.visibleIndex]);
                for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
                    if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        visibleColumns[dataIndex].visibleIndex = updatedIndex;
                    }
                }
                visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
                visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
                let allOptions = gridInstance.option();
                allOptions.customizeColumns(visibleColumns);
                columnChooserView._updateList(true);
                gridInstance.option("columns", visibleColumns);

                gridInstance.endUpdate();

                gridInstance.refresh();
            }
        });
    }

    getColumnIndex(columns: any, dataIndex: any) {
        for (let i = 0; i < columns.length; i++) {
            if (columns[i].index == dataIndex) {
                return i;
            }
        }
    }

    processGridData(data: GetAgentMaintenanceGridGenericDataDTO) {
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

        let gridComponentList = this.gridComponents.toArray();
        for (let i = 0; i < this.agentParentGrids.length; i++) {
            this.paginatedGridDataSource[this.agentParentGrids[i].grid] = new CustomStore({
                "load": (loadOptions) => {
                    if (this.objectIsEmpty(this.queryData)) {
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    }
                    if (this.domain.recordEdited) {
                        if (this.editedNow) {
                            this.editedNow = false;
                        }

                        return Promise.resolve({
                            "data":       this.agentMaintenanceGrid[this.agentParentGrids[i].grid],
                            "totalCount": this.totalCountList[this.agentParentGrids[i].grid]
                        });
                    }
                    let params: any = {};
                    if (loadOptions.skip == 0 || loadOptions.skip) {
                        params.skipRows = loadOptions.skip;
                    }
                    if (loadOptions.take == 0 || loadOptions.take != null) {
                        params.takeRows = loadOptions.take;
                    }
                    if (loadOptions.sort && (loadOptions.sort as any).length > 0) { // to do
                        params.sortOptions = [];
                        (loadOptions.sort as any).forEach(option => {
                            if (option.selector == "agentStat") {
                                this.agentStatSort = option;
                            } else {
                                    params.sortOptions.push({
                                        ...option,
                                        selector:
                                        this.convertFieldNamesForFilter(option?.selector??"")
                                    });
                            }
                        });
                    }
                    if (loadOptions.filter && loadOptions.filter.length > 0) {
                        let filterOptions = [];
                        this.prepareFilterOptionsList(loadOptions.filter, filterOptions, this.agentParentGrids[i].grid, gridComponentList[i].getGridInstance());
                        params.filterOptions = filterOptions;
                    }
                    params.parentTable = this.agentParentGrids[i].grid;
                    if (loadOptions.requireTotalCount || this.isExporting) {  // force load
                        params.requireTotalCount = true;
                        return this.getPaginatedAgentMaintenanceGridData(params);
                    } else {
                        if ("select" in loadOptions) {
                            if (this.preventAutoSelectAll) {
                                this.preventAutoSelectAll = false;
                                return;
                            }
                            let dataGrid = gridComponentList[i].getGridInstance();

                            if (this.allSelected) {
                                let keys = dataGrid.getSelectedRowKeys();
                                dataGrid.deselectRows(keys);
                            } else {
                                dataGrid.selectRows(this.agentMaintenanceGrid[this.agentParentGrids[i].grid], false);
                            }

                            this.allSelected = !this.allSelected;
                        }
                    }
                },
                "update":  (key, values) => {
                    key.isEdited = true;
                    this.domain.recordEdited = true;
                    this.editedNow = true;
                    let dataGrid = gridComponentList[i].getGridInstance();
                    this.agentMaintenanceGrid[this.agentParentGrids[i].grid] = dataGrid.getDataSource().items();
                    let editedIndex = dataGrid.getRowIndexByKey(key);
                    this.editedGridRows.set(this.agentParentGrids[i].grid, editedIndex)
                    this.agentMaintenanceGrid[this.agentParentGrids[i].grid][editedIndex] = { ...this.agentMaintenanceGrid[this.agentParentGrids[i].grid][editedIndex],
                        ...values };
                    return Promise.resolve([]);
                }
            });
        }
    }

    getPaginatedAgentMaintenanceGridData(paginateParams: GetAgentMaintenanceGridDataRequestDTO) {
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
            filteredStatuses.push('C');
        }
        if (this.showAllRecords) {
            filteredStatuses.push('show_all');
        }
        let params: GetAgentMaintenanceGridDataRequestDTO = {
            ...paginateParams,
            "agentType":        this.queryData ? this.queryData.agentType : "",
            "hostMrpType":      this.queryData.mrpType,
            "filteredStatuses": filteredStatuses,
            "boundType":        this.boundType,
            "businessUnit":     this.domain.originalGridDataFromInterface.businessUnit
        };

		if (params.filterOptions) {
			params.filterOptions.forEach(filterOption => {
				if (filterOption.dateValues) {
					filterOption.dateValues = filterOption.dateValues.map(dateValue => dateToFrmtDate(dateValue));
				}
			})
		}

        return firstValueFrom(this.maintainenceService.getAgentMaintenanceGridData(params)).then(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve({
                    "data":       [],
                    "totalCount": 0
                });
            } else {
                if (data.gridData) {
                    this.domain.recordEdited = false;
                    this.editedGridRows.clear();
                    let agentGridData = this.processGridData(data.gridData);
                    this.totalCountList[params.parentTable] = data.totalCount;
                    let dataSource = this.distributePaginatedAgentGridData(agentGridData, params.parentTable);
                    if (dataSource.length > 0 && this.agentStatFilter.length > 0) {
                        dataSource = this.applyFilters(dataSource, this.agentStatFilter);
                        this.agentStatFilter = [];
                    }
                    if (dataSource.length > 0 && this.agentStatSort) {
                        if (this.agentStatSort.desc) {
                            dataSource.sort((a, b) => b.agentStat - a.agentStat);
                        } else {
                            dataSource.sort((a, b) => a.agentStat - b.agentStat);
                        }
                        this.agentStatSort = null;
                    }
                    return Promise.resolve({
                        "data":       dataSource,
                        "totalCount": data.totalCount
                    });
                }
            }
        });
    }

    distributePaginatedAgentGridData(agentGridData: any, parentGrid: string) {
        let agentType = this.queryData.agentType;
        let boundType = this.getBoundType();
        switch (agentType) {
            case "ASL":
                if (parentGrid == 'asl') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgAslData ? agentGridData.stgAslData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'aslStatus' && this.queryData.mrpType === "ORACLE") {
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
            case "Project":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgProjectData ? agentGridData.stgProjectData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Customer":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgCustomerData ? agentGridData.stgCustomerData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgCustomerSitesData ? agentGridData.stgCustomerSitesData : [];
                if (this.queryData.mrpType !== "DELTEK") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgCustomerSiteContactsData ? agentGridData.stgCustomerSiteContactsData : [];
                }
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Department":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgDepartmentsData ? agentGridData.stgDepartmentsData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "ItemMaster":
                if (parentGrid == 'itemMaster') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgItemMasterData || [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'altItem' && !(this.queryData.mrpType === "ORACLE")) {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgAltItemData || [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "Personnel":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgPersonnelData ? agentGridData.stgPersonnelData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgPersonnelBumData ? agentGridData.stgPersonnelBumData : [];
                if (this.queryData.mrpType === "TIPQA" || this.queryData.mrpType === "SAP") {
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgPersonnelBumJobData ? agentGridData.stgPersonnelBumJobData : [];
                }
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "POLine":
                if (parentGrid == 'poLineItem') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgPoLineItemData ? agentGridData.stgPoLineItemData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'poLineItemClause' && !(this.queryData.mrpType === "SAP")) {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgPoLineItemClauseData ? agentGridData.stgPoLineItemClauseData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "Inventory":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgInvTransactionData ? agentGridData.stgInvTransactionData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Receiver":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgReceiverData ? agentGridData.stgReceiverData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgSerialNumData ? agentGridData.stgSerialNumData : [];
                if (this.queryData.mrpType === "TIPQA" || this.queryData.mrpType === "SAP") {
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
                if (parentGrid == 'routing') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgRouteCodeData ? agentGridData.stgRouteCodeData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'operation') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "SNAssign":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgSnTransStampData ? agentGridData.stgSnTransStampData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "Vendor":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgVendorData ? agentGridData.stgVendorData : [];
                this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgVendorSitesData ? agentGridData.stgVendorSitesData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "WorkCenter":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgWorkCenterData ? agentGridData.stgWorkCenterData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "WorkOrder":
                if (parentGrid == 'workOrder') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgWorkOrderData ? agentGridData.stgWorkOrderData : [];
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.stgWorkOrderRouteHeaderData ? agentGridData.stgWorkOrderRouteHeaderData : [];
                    this.agentMaintenanceGrid[this.agentGrids[2].grid] = agentGridData.stgWorkOrderOperationSteps ? agentGridData.stgWorkOrderOperationSteps : [];
                    this.agentMaintenanceGrid[this.agentGrids[4].grid] = agentGridData.stgWoPickListData ? agentGridData.stgWoPickListData : [];
                    this.agentMaintenanceGrid[this.agentGrids[5].grid] = agentGridData.stgBomUpperData ? agentGridData.stgBomUpperData : [];
                    this.agentMaintenanceGrid[this.agentGrids[6].grid] = agentGridData.stgBomLowerData ? agentGridData.stgBomLowerData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'operation') {
                    this.agentMaintenanceGrid[this.agentGrids[3].grid] = agentGridData.stgOperationData ? agentGridData.stgOperationData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[3].grid];
                }
                break;
            case "ASLOut":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostVendorPartStatusData ? agentGridData.gHostVendorPartStatusData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            case "ReceiverOut":
                if (parentGrid == 'gHostTrans') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                    if (this.queryData.mrpType === "DELTEK") {
                        this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.gHostTransDispData ? agentGridData.gHostTransDispData : [];
                    }
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (this.queryData.mrpType !== "DELTEK" && parentGrid == 'gHostTransDisp') {
                    this.agentMaintenanceGrid[this.agentGrids[1].grid] = agentGridData.gHostTransDispData ? agentGridData.gHostTransDispData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[1].grid];
                }
                break;
            case "MaterialTransactions":
                if (parentGrid == 'gHostTrans') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.gHostTransData ? agentGridData.gHostTransData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'gHostTransDisp') {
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
                if (parentGrid == 'gage') {
                    this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgGageMasterData ? agentGridData.stgGageMasterData : [];
                    return this.agentMaintenanceGrid[this.agentGrids[0].grid];
                } else if (parentGrid == 'gtTstStation') {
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
            case "POClause":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.stgClauseCodeData ? agentGridData.stgClauseCodeData : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            default:
                break;
        }
        return [];
    }

    prepareFilterOptionsList(gridFilters: any, filterOptionsList: any, agentGrid: string, dataGrid: dxDataGrid) {
        if (gridFilters[0] === "!") {
            if (gridFilters[1][1] === "or") {
                for (let i = 0; i < gridFilters[1].length; i = i + 2) {
                    gridFilters[1][i][1] = "<>";
                }
            } else {
                gridFilters[1][1] = "<>";
            }
            this.prepareFilterOptionsList(gridFilters[1], filterOptionsList, agentGrid, dataGrid);
            return;
        }
        if (gridFilters[1] !== "and" && gridFilters[1] !== "or") {
            if (filterOptionsList.length > 0) {
                let index = filterOptionsList.findIndex(row => (row.fieldName == gridFilters[0] &&
                    row.filterType == gridFilters[1]));
                if (index > -1) {
                    this.addFilterValue(filterOptionsList[index], gridFilters[2]);
                    return;
                }
            }
            let newFilter: any = {
                "fieldName":  gridFilters[0],
                "filterType": gridFilters[1]
            };
            newFilter.filterDataType = dataGrid.columnOption(gridFilters[0], "dataType");
            this.addFilterValue(newFilter, gridFilters[2]);
            if (gridFilters[0] == "agentStat") {
                this.agentStatFilter.push(newFilter);
            } else {
                filterOptionsList.push(newFilter);
            }
            return;
        } else if ((gridFilters[0][1] == "<" && gridFilters[2][1] == ">=") || (gridFilters[0][1] == ">=" && gridFilters[2][1] == "<") &&
            dataGrid.columnOption(gridFilters[0][0], "dataType") == "date" && gridFilters[0][0] == gridFilters[2][0]) {
            gridFilters[0][1] = gridFilters[1] === "or" ? "<>" : "=";
            gridFilters[2][1] = gridFilters[1] === "or" ? "<>" : "=";
            this.prepareFilterOptionsList(gridFilters[0], filterOptionsList, agentGrid, dataGrid);
            this.prepareFilterOptionsList(gridFilters[2], filterOptionsList, agentGrid, dataGrid);
        } else {
            this.prepareFilterOptionsList(gridFilters[0], filterOptionsList, agentGrid, dataGrid);
            let tempFilters = gridFilters.length > 3 ? gridFilters.slice(2, gridFilters.length) : gridFilters[2];
            this.prepareFilterOptionsList(tempFilters, filterOptionsList, agentGrid, dataGrid);
        }
    }

    addFilterValue(filterOption: any, value: any) {
        filterOption.fieldName = this.convertFieldNamesForFilter(filterOption.fieldName);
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

    refreshGrids() {
        let gridComponentList = this.gridComponents.toArray();
        for (let i = 0; i < this.agentParentGrids.length; i++) {
            gridComponentList[i].getGridInstance().refresh();
        }
    }

    applyFilters(dataSource: any, filterOptions: any) {
        filterOptions.forEach(option => {
            if (dataSource.length > 0) {
                switch (option.filterType) {
                    case "contains":
                        dataSource = dataSource.filter(row => row.agentStat.includes( option.stringValues[0]));
                        break;
                    case "notcontains":
                        dataSource = dataSource.filter(row => !row.agentStat.includes( option.stringValues[0]));
                        break;
                    case "startswith":
                        dataSource = dataSource.filter(row => row.agentStat.startsWith( option.stringValues[0]));
                        break;
                    case "endswith":
                        dataSource = dataSource.filter(row => row.agentStat.endsWith( option.stringValues[0]));
                        break;
                    case "=":
                        dataSource = dataSource.filter(row => row.agentStat === option.stringValues[0]);
                        break;
                    case "<>":
                        dataSource = dataSource.filter(row => row.agentStat !== option.stringValues[0]);
                        break;
                    default:
                        break;
                }
            }
        });
        return dataSource;
    }

    openPurgeSelectedModal(): void {
        showModal("#purgeSelectedModal");
    }

    convertFieldNamesForFilter(fieldName: string): string {
        switch (fieldName) {
            case "vnumber":
                return "VNumber";
            case "vname":
                return "VName";
            case "vtype":
                return "VType";
            default:
                return fieldName;
        }
    }

    deleteSelectedRow(): void {
        hideModal("#purgeSelectedModal");

        let gridComponentList = this.gridComponents.toArray();
        let toBeSavedOrUpdatedRows: any = [];
        let boundType: string = this.getBoundType();
        let saveRequest: any = {};

        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = gridComponentList[i].getGridInstance();
            let rows = dataGrid.getSelectedRowsData();
            toBeSavedOrUpdatedRows.push(rows);
        }

        saveRequest = this.populateRequestDataWithSelectedRows(toBeSavedOrUpdatedRows, boundType);

        let params: SaveAgentGridMaintenanceDataRequestDTO = {
            "savedOrUpdatedObj": saveRequest,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.domain.originalGridDataFromInterface.businessUnit
        };

        this.maintainenceService.deleteAgentMaintenanceGridData(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.preventAutoSelectAll = true;
                this.refreshGrids();
                this.domain.recordEdited = false;
                this.editedGridRows.clear();
            }
        });
    }

    populateRequestDataWithSelectedRows(toBeSavedOrUpdatedRows: any, boundType: string): void {
        let saveRequest: any = {};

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
            case "Project":
                saveRequest.stgProjectData = toBeSavedOrUpdatedRows[0];
                break;
            case "Customer":
                saveRequest.stgCustomerData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgCustomerSitesData = toBeSavedOrUpdatedRows[1];
                if (this.queryData.mrpType !== "DELTEK" ) {
                    saveRequest.stgCustomerSiteContactsData = toBeSavedOrUpdatedRows[2];
                }
                break;
            case "Department":
                saveRequest.stgDepartmentsData = toBeSavedOrUpdatedRows[0];
                break;
            case "ItemMaster":
                saveRequest.stgItemMasterData = toBeSavedOrUpdatedRows[0];
                if (!(this.queryData.mrpType === "ORACLE")) {
                    saveRequest.stgAltItemData = toBeSavedOrUpdatedRows[1];
                }
                break;
            case "Inventory":
                saveRequest.stgInvTransactionData = toBeSavedOrUpdatedRows[0];
                break;
            case "Personnel":
                saveRequest.stgPersonnelData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgPersonnelBumData = toBeSavedOrUpdatedRows[1];
                if (this.queryData.mrpType === "TIPQA" || this.queryData.mrpType === "SAP") {
                    saveRequest.stgPersonnelBumJobData = toBeSavedOrUpdatedRows[2];
                }
                break;
            case "POLine":
                saveRequest.stgPoLineItemData = toBeSavedOrUpdatedRows[0];
                if (!(this.queryData.mrpType === "SAP")) {
                    saveRequest.stgPoLineItemClauseData = toBeSavedOrUpdatedRows[1];
                }
                break;
            case "Receiver":
                saveRequest.stgReceiverData = toBeSavedOrUpdatedRows[0];
                saveRequest.stgSerialNumData = toBeSavedOrUpdatedRows[1];
                if (this.queryData.mrpType === "TIPQA" || this.queryData.mrpType === "SAP") {
                    saveRequest.stgReceiverDatesData = toBeSavedOrUpdatedRows[2];
                }
                break;
            case "RepairOrder":
                saveRequest.stgRepairOrderData = toBeSavedOrUpdatedRows[0];
                break;
            case "Routing":
                saveRequest.stgOperationData = toBeSavedOrUpdatedRows[1];
                saveRequest.stgRouteCodeData = toBeSavedOrUpdatedRows[0];
                break;
            case "SNAssign":
                saveRequest.stgSnTransStampData = toBeSavedOrUpdatedRows[0];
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
                saveRequest.stgOperationData = toBeSavedOrUpdatedRows[1];
                saveRequest.stgWorkOrderRouteHeaderData = toBeSavedOrUpdatedRows[2];
                saveRequest.stgWorkOrderOperationSteps = toBeSavedOrUpdatedRows[3];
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
            case "POClause":
                saveRequest.stgClauseCodeData = toBeSavedOrUpdatedRows[0];
                break;
            default:
                break;
        }

        return saveRequest;
    }
}

