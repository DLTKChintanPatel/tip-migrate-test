// LINT_TAG 904486F35C26E387DFEA6A0F1F01C134D11C5F2A6878E94C60B6621FB0B79187
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
class agentLogController extends configurationInterface {
    constructor(agentLogService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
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
        this.getAgentLog();
        // if($stateParams) {
        //     this.domain.originalGridDataFromInterface = $stateParams.listData;
        //     //console.log(JSON.stringify(this.stateList));
        // }
    }

    clearQuery() {
        this.queryData = {};
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.agentLogService.getAgentLogGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            mode: 'virtual'
        }
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            let dataGrid = getGridInstance(self.gridAgentLogContainer);

            if(this.agentLogList.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if(rowData){
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);

                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions){
                    self_.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.originalGridData = items;
                        if(!self_.domain.firstLoad){
                            self_.domain.currentRecordIndex = 0;
                            self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                            self_.changeSelectedRow();
                        }
                        else{
                            self_.domain.firstLoad = false;
                        }
                    });
                }
            }
        }
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            //probably show the log in a memo!
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.gridAgentLogContainer, self.gridAgentLogGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridAgentLogContainer, self.gridAgentLogGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridAgentLogContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
    
    getAgentLog() {
        let params = {
            // businessUnit: this.userData.businessUnit,
            // serviceType: this.queryData.serviceType,
            // processType: this.queryData.processType,
            // agentType: this.queryData.agentType
            businessUnit: "PRD",
            serviceType: "ORACLE",
            processType: "ORACLETOQA",
            agentType: "Contract"
        };
        this.agentLogService.getAgentLog(params).then(data => {
            if (data.agentLogList) {
                this.agentLogList = data.agentLogList;
            } else {
                this.agentLogList = [];
            }
            this.mapSource = new DevExpress.data.DataSource({
                store: this.agentLogList,
                paginate: false
            });
            this.domain.currentRecordIndex = null;
            this.domain.currentSelectedRecord = null;
            this.$state.go("app.configurationinterface.agentLog");
        });
    }

    dateTimeConvertion(dateObj) {
        if (dateObj) {
            var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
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

    getResults() {
        let params = {
            "agentServer": "BUILDER-V710",
            "businessUnit": "PRD",
            "mrpType": "ORACLE"
        };

        this.dataService.getAgentsInfo(params).then(data => {
            // if (data.agentInfoList) {
            //     this.domain.securityGroupList = data.agentInfoList;
            // } else {
            //     this.domain.securityGroupList = [];
            // }
            // this.mapSource = new DevExpress.data.DataSource({
            //     store: this.domain.securityGroupList,
            //     paginate: false
            // });
            // this.domain.currentRecordIndex = null;
            // this.domain.currentSelectedRecord = null;
            // this.$state.go("app.accesscontrol.log.loglist");
            console.log(JSON.stringify(data.agentInfoList));
        });
    }
}

export default agentLogController;