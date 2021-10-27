// LINT_TAG 50DA8555FA8DC48AA7005DAB93A67F442410FB324C2CB2E9FC6B244F45E71812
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
        this.messageDialogBoxService = messageDialogBoxService;

        this.unsupportedAgents = [ "NC", "SpecificCriteria", "SNConfig", "ReceiverStock", "GtCalibration", "Gage" ];
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
            // this.domain.originalGridDataFromInterface = $stateParams.listData;
            //console.log(JSON.stringify(this.stateList));
        }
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
                if (this.objectIsEmpty(this.queryData)) {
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
                    return this.agentLogService.getAgentLog(params)
                        .then( (data) => {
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
        $scope.$on('RUN_ONCE_CONFIGURATION_INTERFACE', () => {
            this.triggerRunOnce();
        });
        super.setActiveAgentSliders();
    }
    refreshLogs() {
        $("#" + this.gridAgentLogContainer).dxDataGrid('instance').refresh();
        if (!this.objectIsEmpty(this.queryData)) {
            this.refreshDataFields();
        }
    }

    refreshDataFields() {
        let params = {
            "agentStatusPk": this.queryData.agentStatusPk,
            "businessUnit":  this.domain.originalGridDataFromInterface.businessUnit
        };
        this.dataService.getAgentInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    lodash.merge(this.queryData, data.agentInfoList[0]);
                    this.domain.currentSelectedAgent.agentStatus = this.queryData.agentStatus;
                }
            });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {};
        gridConfig.columns = self.agentLogService.getAgentLogGridColumns(this.vari[0]);
        gridConfig.dataSource = this.customStore;
        gridConfig.remoteOperations = {
            "paging": true
        };
        gridConfig.scrolling = {
            "mode": 'none'
        };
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

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridAgentLogContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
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

    disableForceStopButton() {
        return !( this.domain.currentSelectedAgent.agentStatus  == 'RunOnce' ||  this.domain.currentSelectedAgent.agentStatus == 'Running');
    }

    forceStop() {
        if (this.queryData && this.queryData.agentType) {
            let params = {
                "mrpType":       this.queryData.mrpType,
                "agentType":     this.queryData.agentType,
                "interfaceType": this.queryData.interfaceType,
                "businessUnit":  this.queryData.businessUnit
            };
            this.dataService.forStopBackgroundProcessdAgent(params)
                .then(result => result.data)
                .then(data => {
                    this.showWarningMessage(data.message);
                });
        }
    }
}

export default agentLogController;
