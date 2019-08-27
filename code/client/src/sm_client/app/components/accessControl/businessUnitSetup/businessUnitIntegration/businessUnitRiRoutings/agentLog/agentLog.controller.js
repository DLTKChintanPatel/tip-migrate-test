// LINT_TAG 74D98EE33C10130857E6414BE87FE3EEBAFA9B65E48883A0BC68D775F352D0EF
'use strict';
import $log from 'hlog';
import businessUnitRiRoutings from '../businessUnitRiRoutings.controller';
import GridController from '../../../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'RIROUTINGS';
class agentLogController extends businessUnitRiRoutings {
    constructor(riRoutingsAgentLogService, dataService, $state, businessUnitRiRoutingsDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('agentLog', dataService, businessUnitRiRoutingsDomain, businessUnitSetupDomain, riRoutingsAgentLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitRiRoutingsDomain;
        this.agentLogList = [];
        this.riRoutingsAgentLogService = riRoutingsAgentLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentLogContainer = this.enums.AGENT_LOG_GRID_CONTAINER;
        this.gridAgentLogGenericName = this.enums.AGENT_LOG_GRID_GENERIC_NAME;
        this.gridAgentLogConfig = this.getGridConfigs(this);

        $scope.$on('INITIALIZE_RI_ROUTINGS_CRON', () => {
            this.getAgentLog();
        });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.riRoutingsAgentLogService.getAgentLogGridColumns(this.vari[0]);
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
        this.riRoutingsAgentLogService.getAgentLog(params).then(data => {
            if (data.agentLogList) {
                this.agentLogList = data.agentLogList;
            } else {
                this.agentLogList = [];
            }
        });
    }

    triggerRunOnce() {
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

// LINT_TAG E8F703EC65B7EC2ABD4EA0E0192D2A929066368A94A8D71094A39ACC2908E69
// 'use strict';
// import $log from 'hlog';
// import businessUnitRiRoutings from '../businessUnitRiRoutings.controller';
// import ComponentController from '../../../../../components.controller';

// const SERVICE_TYPE = 'CRONS';
// const AGENT_TYPE = 'riRoutings';
// const AGENT_STATUS_OPTIONS = {
//     "ACTIVE":  'Active',
//     "STOPPED": 'Stopped'
// };

// class businessUnitriRoutingsController extends ComponentController {
//     constructor(name, dataService, businessUnitriRoutingsDomain, businessUnitSetupDomain, businessUnitriRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
//         super(name, dataService, $state, $q, $scope);
//         this.domain = businessUnitriRoutingsDomain;
//         this.businessSetupDomain = businessUnitSetupDomain;
//         this.businessUnitriRoutingsService = businessUnitriRoutingsService;
//         this.dataService = dataService;
//         this.userData = this.dataService.getUser().getUserData();
//         this.Scope = $scope;
//         this.vari = this.dataService.returnLanguage();
//         let self = this;
//         if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriRoutings") && this.name == 'businessUnitriRoutingsController') {
//             this.domain.clear();
//         }

//         this.messageDialogBoxService = messageDialogBoxService;

//         $scope.$on('UPDATE_LANG', function (event, arg) {
//             self.vari = self.dataService.returnLanguage();
//         });
//         $scope.$on('tip:logout', (event) => {
//             $log.info("businessUnitriRoutingsController tip:logout");
//             this.removeOrAddListeners(false);
//             var doLogout = this.cleanup("tip:logout");
//             if ( angular.isUndefined(doLogout) ) {
//                 doLogout = true;
//             }
//             if (doLogout) {
//                 this.logout(true);
//             } else {
//                 this.springlogout();
//             }
//         });
//         $scope.$on('RECORD_CHANGED', () => {
//             this.domain.clear();
//             this.initializeComponent();
//         });
//         this.initializeComponent();
//     }

//     initializeComponent() {
//         if (this.businessSetupDomain && !this.objectIsEmpty(this.businessSetupDomain.currentBuRecord)) {
//             //TODO: need to change the key to business Unit
//             this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
//             this.activate();
//         } else {
//             this.screenIsViewOnly = true;
//         }
//     }

//     activate() {
//         if (this.objectIsEmpty(this.domain.agentData)) {
//             this.getResults();
//         }
//     }

//     getResults() {
//         let params = {
//             "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
//             "serviceType":  SERVICE_TYPE,
//             "agentType":    AGENT_TYPE,
//         };

//         this.dataService.getAgentDetail(params)
//             .then(result => result.data)
//             .then(data => {
//                 if (data.message) {
//                     this.showWarningMessage(data.message);
//                 } else if (data.agentInfoList && data.agentInfoList.length) {
//                     this.domain.agentData = data.agentInfoList[0];
//                 } else {
//                     this.domain.agentData = {};
//                 }
//                 this.Scope.$broadcast('INITIALIZE_RI_ROUTINGS_CRON');
//             });
//     }

//     valueChanged() {
//         this.domain.recordEdited = true;
//     }

//     saveChanges() {
//         // this.showWarningMessage('CHANGES_APPLIED_ON_NEXT_CYCLE').then(res => {
//         this.Scope.$broadcast('SAVE_RI_ROUTINGS_CHANGES');
//         // });
//     }

//     cancelChanges() {
//         this.domain.recordEdited = false;
//         this.Scope.$broadcast('CANCEL_RI_ROUTINGS_CHANGES');
//     }

//     showWarningMessage(message) {
//         return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
//     }

//     changeAgentStatus() {
//         const agent = this.domain.agentData;
//         let params = {
//             "agentStatusPk":    agent.agentStatusPk,
//             "scheduleInterval": agent.agentOptions.riRoutingsOptionsData.ScheduleInterval,
//             "scheduleType":     agent.agentOptions.riRoutingsOptionsData.ScheduleType,
//             "businessUnit":     this.userData.businessUnit,
//             "mrpType":          agent.mrpType
//         };
//         if (agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED) {
//             params.status = AGENT_STATUS_OPTIONS.ACTIVE;
//         } else {
//             params.status = AGENT_STATUS_OPTIONS.STOPPED;
//         }
//         this.dataService.changeAgentStatus(params)
//             .then(result => result.data)
//             .then(data => {
//                 if (data.message) {
//                     this.showWarningMessage(data.message);
//                 } else {
//                     this.getResults();
//                 }
//             });
//     }

//     cleanup(eventType, event) {
//         $log.info("cleanup eventType =" + eventType);
//         var doLogout = true;
//         switch (eventType) {
//             case "stateChange":
//                 super.cleanup();
//                 $log.info("goingtostate=", super.getGoingToState());
//                 if (this.domain.recordEdited) {
//                     if (this.name != 'businessUnitriRoutingsController') {
//                         this.showWarningMessage('SAVE_DATA_WARNING');
//                     }
//                     event.preventDefault();
//                 }
//                 doLogout = false;

//                 break;
//             default:
//                 super.cleanup();
//                 break;
//         }
//         return doLogout;
//     }
// }
// export default businessUnitriRoutingsController;
