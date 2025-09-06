import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import CustomStore from "devextreme/data/custom_store";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmptyString, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitLaborDataSyncDomain } from "../businessUnitLaborDataSync.domain";
import { BusinessUnitLaborDataSyncService } from "../businessUnitLaborDataSync.service";
import { AgentLogService } from "./agentLog.service";
import * as lodash from 'lodash';
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { AgentProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentProcessRequestDTO.model";
import { AgentLogDTO } from "src/sm_client/app/common/dataservice/dto/agentLogDTO.model";
import { BusinessUnitLaborDataSyncCommonController } from "../businessUnitLaborDataSyncCommon.controller";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'LaborDataSync';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};
const AGENT_OPTION_KEY = 'TLaborDataSyncOptions.Data';

@Component({
    selector: 'agent-log',
    templateUrl: "./agentLog.html",
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AgentLogComponent extends BusinessUnitLaborDataSyncCommonController implements OnInit, AfterViewInit, OnDestroy {

    agentLogList: AgentLogDTO[];
    gridAgentLogContainer: string;
    gridAgentLogGenericName: string;
    customStore: CustomStore;
    agentLogGridHelper: GridHelper;
    gridAgentLogConfig: TipGridConfig<AgentLogDTO>;
    isExporting: boolean = false;

    @ViewChild(GridComponent) agentLogGridComponent: GridComponent;

    constructor(private agentLogService: AgentLogService, businessUnitLaborDataSyncService: BusinessUnitLaborDataSyncService,
    public domain: BusinessUnitLaborDataSyncDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super("agentLog", businessUnitLaborDataSyncService, domain, businessSetupDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_LABOR_DATA_SYNC_CRON', () => {
            this.refreshLogs();
        });
        
    }

    ngAfterViewInit(): void {
        this.agentLogGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridAgentLogContainer, 
        this.gridAgentLogGenericName, this.agentLogGridComponent.getGridInstance());
        this.gridAgentLogConfig = this.getGridConfigs();

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        this.agentLogList = [];
        this.userData = this.angularDataService.getUser().getUserData();
        this.gridAgentLogContainer = GRID_CONTAINERS_GENERIC_NAMES.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = GRID_CONTAINERS_GENERIC_NAMES.AGENT_LOG_GRID_GENERIC_NAME;
        this.configAgentGrid();
       
    }

    configAgentGrid() : void {
        this.customStore = new CustomStore({
            "key":  "logId",
            "load": (loadOptions) => {
                let params: AgentsInfoRequestDTO = {};
                if (loadOptions.skip) {
                    params.skipRows = loadOptions.skip;
                }
                if (loadOptions.take) {
                    params.takeRows = loadOptions.take;
                }
                if (objectIsEmpty(this.userData)) {
                    return Promise.resolve({
                        "data":       [],
                        "totalCount": 0
                    });
                }
                if (loadOptions.requireTotalCount || this.isExporting) { // force load
                    params.requireTotalCount = true;
                    params = {
                        ...params,
                        "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
                        "serviceType":  SERVICE_TYPE,
                        "processType":  SERVICE_TYPE,
                        "agentType":    AGENT_TYPE
                    };
                    return firstValueFrom(this.agentLogService.getAgentLog(params))
                        .then((data) => {
                            if (data.message) {
                                this.showWarningMessage(data.message);
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }
                            this.agentLogList = lodash.cloneDeep(data.agentLogList);
                            return Promise.resolve( {
                                "data":       data.agentLogList,
                                "totalCount": data.totalCount
                            })
                        })
                        .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                } else {
                    this.agentLogGridComponent.getGridInstance().refresh();
                }
            }
        });

    }

    getGridConfigs(): TipGridConfig<AgentLogDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentLogContainer); //Load default config from Grid Component
        gridConfig.columns = this.agentLogService.getAgentLogGridColumns(this.vari[0]);
        gridConfig.dataSource = this.customStore as any;
        gridConfig.remoteOperations = {
            "paging": true
        }; 
        gridConfig.scrolling.mode = 'standard';
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 100
        };
        gridConfig.pager = {
            "visible": true,
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 100, 300, 500, 1000, 3000 ],
            "showInfo":             true,
        }; 
        gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        return gridConfig;
    }

    changeStatus(): void {
        const agent = this.domain.agentData;

        let params: ChangeAgentStatusRequestDTO = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions[AGENT_OPTION_KEY].ScheduleInterval,
            "scheduleType":     agent.agentOptions[AGENT_OPTION_KEY].ScheduleType,
            "businessUnit":     this.businessSetupDomain.currentBuRecord.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit,
            "mrpType":          agent.mrpType,
            "status":           agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED ? AGENT_STATUS_OPTIONS.ACTIVE : AGENT_STATUS_OPTIONS.STOPPED
        };

    this.agentLogService.changeAgentStatus(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.agentData.agentStatus = agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED ? AGENT_STATUS_OPTIONS.ACTIVE : AGENT_STATUS_OPTIONS.STOPPED;
                    this.getResults();
                }
            });
    }
    triggerRunOnce(): void {
        if (this.domain.agentData && this.domain.agentData.agentType) {
            let params: AgentProcessRequestDTO = {
                "mrpType":       this.domain.agentData.mrpType,
                "agentType":     this.domain.agentData.agentType,
                "businessUnit":  this.domain.agentData.businessUnit,
                "interfaceType": this.domain.agentData.interfaceType,
            };
            this.agentLogService.runOnceAgentBackgroundProcessHostToStg(params)
                .subscribe(data => {
                    this.showWarningMessage(data.message);
                    if (data.messageType == 'INFO') {
                        this.domain.agentData.agentStatus = 'RunOnce';
                    }
                });
        }
    }

    refreshLogs(): void {
        this.agentLogGridComponent.getGridInstance().refresh();
        if (this.domain.agentData) {
            this.refreshDataFields();
        }
    }

    refreshDataFields(): void {
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk": this.domain.agentData.agentStatusPk,
            "businessUnit":  this.businessSetupDomain.currentBuRecord.businessUnit
        };
        this.agentLogService.getAgentInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    lodash.merge(this.domain.agentData, data.agentInfoList[0]);
                }
            });
    }

    isScheduleTypePopulated() {
        let laborOptionsData: any = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
        return !isNullOrEmptyString(laborOptionsData.ScheduleType);
    }

    isAPIConnectionFieldsNotPopulated() {
        let laborOptionsData: any = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
        return isNullOrEmptyString(laborOptionsData.Username) || isNullOrEmptyString(laborOptionsData.Password)
            || isNullOrEmptyString(laborOptionsData.ApiUrl) || isNullOrEmptyString(laborOptionsData.ApiKey);
    }
}// Missing CommonModule export
