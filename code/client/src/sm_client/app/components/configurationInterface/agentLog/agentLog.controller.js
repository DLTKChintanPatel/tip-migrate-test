// LINT_TAG F8240038D88FEA17EF4EAB6F3970321A8AD948A1B86F41855AE53999014FF421
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import lodash from 'lodash';
class agentLogController extends configurationInterface {
    constructor(agentLogService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $interval) {
        super('agentLog', dataService, configurationInterfacedomain, agentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.queryData = {};
        this.agentLogList = [];
        this.agentLogService = agentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        this.gridAgentLogConfig = this.getGridConfigs(this);
        this.messageDialogBoxService = messageDialogBoxService;

        this.unsupportedAgents = [ "NC", "SpecificCriteria", "SNConfig", "ReceiverStock", "GtCalibration", "Gage" ];
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            // this.domain.originalGridDataFromInterface = $stateParams.listData;
            //console.log(JSON.stringify(this.stateList));
        }
        this.getAgentLog();
        $scope.$on('RUN_ONCE_CONFIGURATION_INTERFACE', () => {
            this.triggerRunOnce();
        });
    }
    refreshLogs() {
        var lastLogId = lodash.max(this.agentLogList.map(function(o) {
            return o.agentLogDetailId;
        }));

        let params = {
            "businessUnit":  this.userData.businessUnit,
            "serviceType":   this.queryData.mrpType,
            "processType":   this.queryData.interfaceType,
            "agentType":     this.queryData.agentType,
            "agentStatusPk": this.queryData.agentStatusPk,
            "lastLogId":     lastLogId
        };

        this.dataService.getAgentLogUpdates(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.agentLogList = data.agentLogList.concat(this.agentLogList);
                    lodash.merge(this.queryData, data.agentInfoList[0]);
                    this.domain.currentSelectedAgent.agentStatus = this.queryData.agentStatus;
                }
            });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.agentLogService.getAgentLogGridColumns(this.vari[0]);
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

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridAgentLogContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getAgentLog() {
        if (this.objectIsEmpty(this.queryData)) {
            return;
        }
        let params = {
            "businessUnit": this.userData.businessUnit,
            "serviceType":  this.queryData.mrpType,
            "processType":  this.queryData.interfaceType,
            "agentType":    this.queryData.agentType
        };
        this.agentLogService.getAgentLog(params).then(data => {
            if (data.agentLogList) {
                this.agentLogList = data.agentLogList;
            } else {
                this.agentLogList = [];
            }
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.agentLogList,
                "paginate": false
            });
            this.domain.currentRecordIndex = null;
            this.domain.currentSelectedRecord = null;
        });
    }

    dateTimeConvertion(dateObj) {
        if (dateObj) {
            var months = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];
            let d = dateObj;
            let year = d.getFullYear();
            let mnth = months[d.getMonth() + 1];
            let dat = d.getDate();
            let date = String(dat + '-' + mnth + '-' + year);
            return date;
        } else {
            return null;
        }
    }

    triggerRunOnce() {
        if (this.queryData && this.queryData.agentType) {
            if (this.queryData.mrpType == 'TIPQA') {
                this.rungenericInterfaceAgent();
            } else {
                let params = {
                    "mrpType":       this.queryData.mrpType,
                    "agentType":     this.queryData.agentType,
                    "interfaceType": this.queryData.interfaceType,
                    "businessUnit":  this.queryData.businessUnit
                };
                this.dataService.runOnceAgentBackgroundProcessHostToStg(params)
                    .then(result => result.data)
                    .then(data => {
                        this.showWarningMessage(data.message);
                        if (data.messageType == 'INFO') {
                            //this.domain.agentData.agentStatus = 'RunOnce';
                            this.queryData.agentStatus = 'RunOnce';
                            this.domain.currentSelectedAgent.agentStatus  = 'RunOnce';
                        }
                    });
            }
        }
    }

    rungenericInterfaceAgent() {
        if (!this.unsupportedAgents.includes(this.queryData.agentType)) {
            let params = {
                "mrpType":       this.queryData.mrpType,
                "agentType":     this.queryData.agentType,
                "interfaceType": 'HOSTTOQA',
                "businessUnit":  this.queryData.businessUnit
            };
            this.dataService.runOnceAgentBackgroundProcess(params)
                .then(result => result.data)
                .then(data => {
                    this.showWarningMessage(data.message);
                    if (data.messageType == 'INFO') {
                        //this.domain.agentData.agentStatus = 'RunOnce';
                        this.queryData.agentStatus = 'RunOnce';
                        this.domain.currentSelectedAgent.agentStatus  = 'RunOnce';
                    }
                });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("THIS_AGENT_IS_NOT_AVAILABLE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }
}

export default agentLogController;
