// LINT_TAG A36869E4DC6AC323FE35CF1783F3FF4EEB8C6B3B9A7BC2757DBD6E3F79B2FC7D
'use strict';
import $log from 'hlog';
import businessUnitPoDetail from '../businessUnitPoDetail.controller';
import GridController from '../../../../../grid/grid.controller';
import lodash from 'lodash';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../../../grid/grid.controller';
const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'PODETAIL';
class agentLogController extends businessUnitPoDetail {
    constructor(poDetailAgentLogService, dataService, $state, businessUnitPoDetailDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('agentLog', dataService, businessUnitPoDetailDomain, businessUnitSetupDomain, poDetailAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitPoDetailDomain;
        this.agentLogList = [];
        this.poDetailAgentLogService = poDetailAgentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        this.gridAgentLogConfig = this.getGridConfigs(this);
        $scope.$on('INITIALIZE_PO_DETAIL_CRON', () => {
            this.getAgentLog();
        });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.poDetailAgentLogService.getAgentLogGridColumns(this.vari[0]);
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
            "businessUnit": lodash.get(this.businessSetupDomain, 'currentBuRecord.businessUnit', ''),
            "serviceType":  SERVICE_TYPE,
            "processType":  SERVICE_TYPE,
            "agentType":    AGENT_TYPE
        };
        this.poDetailAgentLogService.getAgentLog(params).then(data => {
            if (data.agentLogList) {
                this.agentLogList = data.agentLogList;
            } else {
                this.agentLogList = [];
            }
        });
    }

    triggerRunOnce() {
        //return; // TODO: will remove this line after server side implementation completed
        if (this.domain.agentData && this.domain.agentData.agentType) {
            let params = {
                "mrpType":      this.domain.agentData.mrpType,
                "agentType":    this.domain.agentData.agentType,
                "businessUnit": this.domain.agentData.businessUnit
            };
            this.dataService.runOnceAgentBackgroundProcessHostToStg(params)
                .then(result => result.data)
                .then(data => {
                    if (data.messageType == 'ERROR' && data.message) {
                        // this.showWarningMessage(data2.message);
                    } else {
                        //todo: update log
                    }
                    this.getAgentLog();
                });
        }
    }
}

export default agentLogController;
