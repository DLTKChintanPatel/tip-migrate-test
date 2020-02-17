// LINT_TAG D96876F3EB01DF288D9087D8920FCA26D063E31271C5A54C52DD7048086D9E6F
'use strict';
import $log from 'hlog';
import GridController from '../../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../../../grid/grid.controller';
import EmailIntegrationEscalationController from '../emailIntegrationEscalation.controller';
import lodash from 'lodash';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'ESCALATION';

class agentLogController extends EmailIntegrationEscalationController {
    constructor(dataService,  businessUnitSetupDomain, emailEscalationAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('agentLog', dataService, businessUnitSetupDomain, emailEscalationAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.agentLogList = [];
        this.emailEscalationAgentLogService = emailEscalationAgentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        var self = this;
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
                if (self.objectIsEmpty(self.userData)) {
                    return Promise.resolve({
                        "data":       [],
                        "totalCount": 0
                    });
                }
                if (loadOptions.requireTotalCount) { // force load
                    params.requireTotalCount = true;
                    params = {
                        ...params,
                        "businessUnit": self.domain.currentBuRecord.businessUnit,
                        "serviceType":  SERVICE_TYPE,
                        "processType":  SERVICE_TYPE,
                        "agentType":    AGENT_TYPE
                    };
                    return self.emailEscalationAgentLogService.getAgentLog(params)
                        .then((data) => {
                            if (data.message) {
                                self.showWarningMessage(data.message);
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
                    // $(this.gridAgentLogContainer).dxDataGrid('instance').refresh();
                    getGridInstance(self.gridAgentLogContainer).refresh();
                }
            }
        });
        this.gridAgentLogConfig = this.getGridConfigs(this);
        this.setAgentInfos();
        $scope.$on('INITIALIZE_ESCALATION_CRON', () => {
            this.setAgentInfos();
            this.refreshLogs();
        });
    }

    setAgentInfos() {
        this.queryData = angular.copy(this.domain.agentData);
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {};
        gridConfig.columns = self.emailEscalationAgentLogService.getAgentLogGridColumns(this.vari[0]);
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
        return gridConfig;
    }

    triggerRunOnce() {
        if (this.queryData && this.queryData.agentType) {
            let params = {
                "mrpType":       this.queryData.mrpType, //CRONS
                "agentType":     this.queryData.agentType, //ESCALATION
                "businessUnit":  this.queryData.businessUnit,
                "interfaceType": this.queryData.interfaceType
            };
            this.emailEscalationAgentLogService.triggerRunOnce(params)
                .then(data => {
                    this.showWarningMessage(data.message);
                    if (data.messageType == 'INFO') {
                        this.agentInfoListEscalation.agentStatus = 'RunOnce';
                    }
                });
        }
    }

    refreshLogs() {
        var dataGrid = getGridInstance(this.gridAgentLogContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
        if (this.domain.agentData) {
            this.refreshDataFields();
        }
    }

    // refreshDataFields() {
    //     let params = {
    //         "agentStatusPk": this.domain.agentData.agentStatusPk,
    //         "businessUnit":  this.userData.businessUnit
    //     };
    //     this.dataService.getAgentInfo(params)
    //         .then(result => result.data)
    //         .then(data => {
    //             if (data.message) {
    //                 this.showWarningMessage(data.message);
    //             } else if (data.agentInfoList && data.agentInfoList.length) {
    //                 lodash.merge(this.domain.agentData, data.agentInfoList[0]);
    //             }
    //         });
    // }
}

export default agentLogController;
