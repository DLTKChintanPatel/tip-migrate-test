// LINT_TAG B59F738C1086392E8472BAA8CCF69559469D426BC2D54AC862D9D9C71372B1D8
'use strict';
import $log from 'hlog';
import businessUnitLaborDataSync from '../businessUnitLaborDataSync.controller';
import GridController from '../../../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';
import lodash from 'lodash';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'LaborDataSync';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};
const AGENT_OPTION_KEY = 'TLaborDataSyncOptions.Data';

class agentLogController extends businessUnitLaborDataSync {
    constructor(laborDataSyncAgentLogService, dataService, $state, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('agentLog', dataService, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, laborDataSyncAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitLaborDataSyncDomain;
        this.agentLogList = [];
        this.laborDataSyncAgentLogService = laborDataSyncAgentLogService;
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
                    return this.laborDataSyncAgentLogService.getAgentLog(params)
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
        $scope.$on('INITIALIZE_LABOR_DATA_SYNC_CRON', () => {
            this.refreshLogs();
        });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {};
        gridConfig.columns = self.laborDataSyncAgentLogService.getAgentLogGridColumns(this.vari[0]);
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
        // if (this.isAPIConnectionFieldsNotPopulated()) {
        //     this.messageDialogBoxService.show(this.getVariMessage("NO_CONNECTION_INFO_FOR_THIS_CRON_JOB"), this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return;
        // }
        const agent = this.domain.agentData;

        let params = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions[AGENT_OPTION_KEY].ScheduleInterval,
            "scheduleType":     agent.agentOptions[AGENT_OPTION_KEY].ScheduleType,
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
        // if (this.isAPIConnectionFieldsNotPopulated()) {
        //     this.messageDialogBoxService.show(this.getVariMessage("NO_CONNECTION_INFO_FOR_THIS_CRON_JOB"), this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return;
        // }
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
                    this.domain.agentData.agentStatus = 'RunOnce';
                });
        }
    }

    refreshLogs() {
        $("#" + this.gridAgentLogContainer).dxDataGrid('instance').refresh();
        if (this.domain.agentData) {
            this.refreshDataFields();
        }
    }

    refreshDataFields() {
        let params = {
            "agentStatusPk": this.domain.agentData.agentStatusPk,
            "businessUnit":  this.userData.businessUnit
        };
        this.dataService.getAgentInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    lodash.merge(this.domain.agentData, data.agentInfoList[0]);
                }
            });
    }

    isScheduleTypePopulated() {
        let laborOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
        return !this.isNullOrEmptyString(laborOptionsData.ScheduleType);
    }

    isAPIConnectionFieldsNotPopulated() {
        let laborOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
        return this.isNullOrEmptyString(laborOptionsData.Username) || this.isNullOrEmptyString(laborOptionsData.Password)
            || this.isNullOrEmptyString(laborOptionsData.ApiUrl) || this.isNullOrEmptyString(laborOptionsData.ApiKey);
    }
}

export default agentLogController;
