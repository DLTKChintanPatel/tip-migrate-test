// LINT_TAG B442BEAA04A7DBED57D4C828BC6BDA44C5777D6EACE199485ACB861DB399B499
'use strict';
import $log from 'hlog';
import businessUnitSrMonthlyResult from '../businessUnitSrMonthlyResult.controller';
import GridController from '../../../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';
import businessUnitSrMonthlyResultController from '../businessUnitSrMonthlyResult.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'SRMNTHRSLT';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};
class agentLogController extends businessUnitSrMonthlyResult {
    constructor(srMonthlyResultAgentLogService, dataService, $state, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('agentLog', dataService, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, srMonthlyResultAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitSrMonthlyResultDomain;
        this.agentLogList = [];
        this.srMonthlyResultAgentLogService = srMonthlyResultAgentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        this.gridAgentLogConfig = this.getGridConfigs(this);

        $scope.$on('INITIALIZE_SR_MONTHLY_RESULT_CRON', () => {
            this.getAgentLog();
        });
        this.getAgentLog();
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.srMonthlyResultAgentLogService.getAgentLogGridColumns(this.vari[0]);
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
        this.srMonthlyResultAgentLogService.getAgentLog(params).then(data => {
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
            "scheduleInterval": agent.agentOptions.tSrMonthlyResultOptions.ScheduleInterval,
            "scheduleType":     agent.agentOptions.tSrMonthlyResultOptions.ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          agent.mrpType,
            "status":           this.domain.agentData.agentStatus,
        };

        if (agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED) {
            params.status = AGENT_STATUS_OPTIONS.ACTIVE;
        } else {
            params.status = AGENT_STATUS_OPTIONS.STOPPED;
        }

        this.dataService.changeAgentStatus(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.agentData.agentStatus = params.status;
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
                    this.refreshLogs();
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
