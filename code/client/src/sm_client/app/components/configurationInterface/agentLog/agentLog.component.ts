import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import CustomStore from "devextreme/data/custom_store";
import * as lodash from 'lodash';
import { AgentLogDTO } from "src/sm_client/app/common/dataservice/dto/agentLogDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { ConfigurationInterfaceDomain, ExtAgentInfoDTO } from "../configurationInterface.domain";
import { ConfigurationInterfaceService } from "../configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "../configurationInterfaceCommon.controller";

import { AgentLogService } from "./agentLog.service";
import { AgentProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentProcessRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LoadOptions } from "devextreme/data";
import { Router } from '@angular/router';

@Component({
    selector: 'agentLog',
    templateUrl: './agentLog.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class AgentLogComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    agentLogList: AgentLogDTO[];
    queryData: ExtAgentInfoDTO;
    gridAgentLogContainer: string;
    gridAgentLogGenericName: string;
    customStore: CustomStore;
    agentLogGridHelper: GridHelper;
    gridAgentLogConfig: TipGridConfig<AgentLogDTO>;

    @ViewChild("agentLog") gridComponent: GridComponent;

    constructor(private agentLogService: AgentLogService,public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService, configurationInterfaceService: ConfigurationInterfaceService, router: Router) {
        super("agentLog",configurationInterfaceService,  domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'RUN_ONCE_CONFIGURATION_INTERFACE', () => {
            this.triggerRunOnce();
        });

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
      
        this.queryData = {};
        this.agentLogList = [];
        this.userData = this.angularDataService.getUser().getUserData();
        this.gridAgentLogContainer = GRID_CONTAINERS_GENERIC_NAMES.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = GRID_CONTAINERS_GENERIC_NAMES.AGENT_LOG_GRID_GENERIC_NAME;

        if (this.tipSharedService.navigationService.getCurrentParams().agentData) {
            this.queryData = this.tipSharedService.navigationService.getCurrentParams().agentData;
        } else if(this.domain.currentSelectedAgent) {
            this.queryData = lodash.cloneDeep(this.domain.currentSelectedAgent);
        }

        this.customStore = new CustomStore({
            "key":  "logId",
            "load": (loadOptions :LoadOptions) => {
                let params: AgentsInfoRequestDTO = {};
                if (loadOptions.skip) {
                    params.skipRows = loadOptions.skip;
                }
                if (loadOptions.take) {
                    params.takeRows = loadOptions.take;
                }
                if (objectIsEmpty(this.queryData)) {
                    return Promise.resolve({
                        "data":       [],
                        "totalCount": 0
                    });
                }
                if (loadOptions.requireTotalCount) { // force load
                    params.requireTotalCount = true;
                    params = {
                        ...params,
                        "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
                        "serviceType":  this.queryData.mrpType,
                        "processType":  this.queryData.interfaceType,
                        "agentType":    this.queryData.agentType
                    };
                    return firstValueFrom(this.agentLogService.getAgentLog(params))
                        .then( (data) => {
                            if (data.message) {
                                this.showWarningMessage(data.message);
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }
                            return Promise.resolve({
                                "data":       data.agentLogList,
                                "totalCount": data.totalCount
                            });
                        })
                        .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                } else {
                   
                    this.gridComponent.getGridInstance().refresh();
                }
            }
        });
        this.gridAgentLogConfig = this.getGridConfigs();

        this.setActiveAgentSliders();

    }

    refreshLogs() {
        this.gridComponent.getGridInstance().refresh();
        if (!objectIsEmpty(this.queryData)) {
            this.refreshDataFields();
        }
    }

    refreshDataFields() {
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk": this.queryData.agentStatusPk,
            "businessUnit":  this.domain.originalGridDataFromInterface.businessUnit
        };
        this.agentLogService.getAgentInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    lodash.merge(this.queryData, data.agentInfoList[0]);
                    this.domain.currentSelectedAgent.agentStatus = this.queryData.agentStatus;
                }
            });
    }

    getGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentLogContainer); //Load default config from Grid Component
        gridConfig.columns = this.agentLogService.getAgentLogGridColumns(this.vari[0]);
        gridConfig.dataSource = this.customStore as any;
        gridConfig.remoteOperations = {
            "paging": true
        };
        gridConfig.scrolling.mode = 'standard';
        gridConfig.export = {
            "enabled":                 false,
            "allowExportSelectedData": false
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 100
        };
        gridConfig.pager = {
            "visible": true,
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 100, 300, 500, 1000, 3000 ],
            "showInfo":             true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.gridComponent.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    triggerRunOnce() {
        if (this.queryData && this.queryData.agentType) {
            let params: AgentProcessRequestDTO = {
                "mrpType":       this.queryData.mrpType,
                "agentType":     this.queryData.agentType,
                "interfaceType": this.queryData.interfaceType,
                "businessUnit":  this.queryData.businessUnit
            };
            this.agentLogService.runOnceAgentBackgroundProcessHostToStg(params)
                .subscribe(data => {
                    this.showWarningMessage(data.message);
                    if (data.messageType == 'INFO') {
                        this.queryData.agentStatus = 'RunOnce';
                        this.domain.currentSelectedAgent.agentStatus  = 'RunOnce';
                    }
                });
        }
    }

    disableForceStopButton() {
        return !( this.domain.currentSelectedAgent.agentStatus  == 'RunOnce' ||  this.domain.currentSelectedAgent.agentStatus == 'Running');
    }

    forceStop() {
        if (this.queryData && this.queryData.agentType) {
            let params: AgentProcessRequestDTO = {
                "mrpType":       this.queryData.mrpType,
                "agentType":     this.queryData.agentType,
                "interfaceType": this.queryData.interfaceType,
                "businessUnit":  this.queryData.businessUnit
            };
            this.agentLogService.forStopBackgroundProcessdAgent(params)
                .subscribe(data => {
                    this.showWarningMessage(data.message);
                });
        }
    }
}// Missing CommonModule export
