// LINT_TAG BEEEA0CB2A1E7FBDF174F65096474FFC504D9B4FDD44140D814425D3B206FB08
'use strict';
import $log from 'hlog';
import businessUnitSrMonthlyResult from '../businessUnitSrMonthlyResult.controller';
import GridController from '../../../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';
import businessUnitSrMonthlyResultController from '../businessUnitSrMonthlyResult.controller';
import lodash from 'lodash';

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
        this.businessSetupDomain = businessUnitSetupDomain;
        this.agentLogList = [];
        this.srMonthlyResultAgentLogService = srMonthlyResultAgentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        this.customStore = new DevExpress.data.CustomStore({
            "key":  "agentLogDetailId",
            "load": (loadOptions) => {
                let params = {};
                if (loadOptions.skip) {
                    params.skipRows = loadOptions.skip;
                }
                if (loadOptions.take) {
                    params.takeRows = loadOptions.take;
                }
                if (this.objectIsEmpty(this.userData)) {
                    return Promise.resolve({
                        "data":       [],
                        "totalCount": 0
                    });
                }
                if (loadOptions.requireTotalCount) { // force load
                    params.requireTotalCount = true;
                    params = {
                        ...params,
                        "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
                        "serviceType":  SERVICE_TYPE,
                        "processType":  SERVICE_TYPE,
                        "agentType":    AGENT_TYPE
                    };
                    return this.srMonthlyResultAgentLogService.getAgentLog(params)
                        .then((data) => {
                            if (data.message) {
                                this.showWarningMessage(data.message);
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }
                            return {
                                "data":       data.agentLogList,
                                "totalCount": data.totalCount
                            };
                        })
                        .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                } else {
                    $(this.gridAgentLogContainer).dxDataGrid('instance').refresh();
                }
            }
        });
        this.gridAgentLogConfig = this.getGridConfigs(this);

        $scope.$on('INITIALIZE_SR_MONTHLY_RESULT_CRON', () => {
            this.refreshLogs();
        });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {};
        gridConfig.columns = self.srMonthlyResultAgentLogService.getAgentLogGridColumns(this.vari[0]);
        gridConfig.dataSource = this.customStore;
        gridConfig.remoteOperations = {
            "paging": true
        };
        gridConfig.scrolling = {
            "mode": 'none'
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 100
        };
        gridConfig.pager = {
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 100, 300, 500, 1000, 3000 ],
            "showInfo":             true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        return gridConfig;
    }

    changeStatus() {
        const agent = this.domain.agentData;

        let params = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions.tSrMonthlyResultOptions.ScheduleInterval,
            "scheduleType":     agent.agentOptions.tSrMonthlyResultOptions.ScheduleType,
            "businessUnit":     this.userData.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit,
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
                "businessUnit":  this.businessSetupDomain.currentBuRecord.businessUnit,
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
        if (this.domain.agentData) {
            this.refreshDataFields().then(() => {
                $("#" + this.gridAgentLogContainer).dxDataGrid('instance').refresh();
            });
        }
    }

    refreshDataFields() {
        let params = {
            "agentStatusPk": this.domain.agentData.agentStatusPk,
            "businessUnit":  this.userData.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit
        };
        return this.dataService.getAgentInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    lodash.merge(this.domain.agentData, data.agentInfoList[0]);
                }
            });
    }
}

export default agentLogController;
