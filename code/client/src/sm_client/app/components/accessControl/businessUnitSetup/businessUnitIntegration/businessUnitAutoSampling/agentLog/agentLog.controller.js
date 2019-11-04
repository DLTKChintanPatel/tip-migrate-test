// LINT_TAG 849E94AC62D7CCE059A9A0872998837706F1C17B0BB601CAD07B3CA165C96F1A
'use strict';
import $log from 'hlog';
import businessUnitAutoSampling from '../businessUnitAutoSampling.controller';
import GridController from '../../../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'AUTOSAMP';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};
class agentLogController extends businessUnitAutoSampling {
    constructor(autoSamplingAgentLogService, dataService, $state, businessUnitAutoSamplingDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('agentLog', dataService, businessUnitAutoSamplingDomain, businessUnitSetupDomain, autoSamplingAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitAutoSamplingDomain;
        this.agentLogList = [];
        this.autoSamplingAgentLogService = autoSamplingAgentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        this.gridAgentLogConfig = this.getGridConfigs(this);

        $scope.$on('INITIALIZE_AUTO_SAMPLING_CRON', () => {
            this.getAgentLog();
        });
        this.getAgentLog();
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.autoSamplingAgentLogService.getAgentLogGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'none'
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 10
        };
        gridConfig.pager = {
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 20, 50, 100 ],
            "showInfo":             true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            //probably show the log in a memo!
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridAgentLogContainer, self.gridAgentLogGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridAgentLogContainer, self.gridAgentLogGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getAgentLog() {
        if (this.objectIsEmpty(this.domain.agentData)) {
            return;
        }
        let params = {
            "businessUnit": this.userData.businessUnit,
            "serviceType":  SERVICE_TYPE,
            "processType":  SERVICE_TYPE,
            "agentType":    AGENT_TYPE
        };
        this.autoSamplingAgentLogService.getAgentLog(params).then(data => {
            if (data.agentLogList) {
                this.agentLogList = data.agentLogList;
            } else {
                this.agentLogList = [];
            }
        });
    }
    changeStatus() {
        const agent = this.domain.agentData;

        let params = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions['TAutoSampOptions.Data'].ScheduleInterval,
            "scheduleType":     agent.agentOptions['TAutoSampOptions.Data'].ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          agent.mrpType,
            "status":           agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED ? AGENT_STATUS_OPTIONS.ACTIVE : AGENT_STATUS_OPTIONS.STOPPED
        };

        this.dataService.changeAgentStatus(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.agentData.agentStatus = agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED ? AGENT_STATUS_OPTIONS.ACTIVE : AGENT_STATUS_OPTIONS.STOPPED;
                    this.getResults();
                }
            });
    }
    triggerRunOnce() {
        if (this.domain.agentData && this.domain.agentData.agentType) {
            let params = {
                "mrpType":       this.domain.agentData.mrpType,
                "agentType":     this.domain.agentData.agentType,
                "businessUnit":  this.domain.agentData.businessUnit,
                "interfaceType": this.domain.agentData.interfaceType,
            };
            this.dataService.runOnceAgentBackgroundProcessHostToStg(params)
                .then(result => result.data)
                .then(data => {
                    this.showWarningMessage(data.message);
                    if (data.messageType == 'INFO') {
                        this.domain.agentData.agentStatus = 'RunOnce';
                    }
                });
        }
    }

    refreshLogs() {
        var lastLogId = Math.max.apply(Math, this.agentLogList.map(function(o) {
            return o.agentLogDetailId;
        }));

        let params = {
            "businessUnit":  this.userData.businessUnit,
            "serviceType":   this.domain.agentData.mrpType,
            "processType":   this.domain.agentData.interfaceType,
            "agentType":     this.domain.agentData.agentType,
            "agentStatusPk": this.domain.agentData.agentStatusPk,
            "lastLogId":     lastLogId
        };

        this.dataService.getAgentLogUpdates(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.agentLogList = data.agentLogList.concat(this.agentLogList);
                    this.domain.agentData = data.agentInfoList[0];
                }
            });
    }
}

export default agentLogController;
