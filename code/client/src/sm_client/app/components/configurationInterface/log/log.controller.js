// LINT_TAG 904486F35C26E387DFEA6A0F1F01C134D11C5F2A6878E94C60B6621FB0B79187
'use strict';
//import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
class logQueryController extends configurationInterface {
    constructor(logQueryService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('logQuery', dataService, configurationInterfacedomain, logQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.queryData = {};
        this.logQueryService = logQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.transactionType = ["", "Internal", "Supplier"];
        if($stateParams) {
            this.domain.originalGridDataFromInterface = $stateParams.listData;
            console.log(JSON.stringify(this.stateList));
        }
        // this.activate();
    }

    activate() {
        this.getResults();
    }

    clearQuery() {
        this.queryData = {};
    }

    getGTransactLogQuery() {
        let params = {
            loginId: this.queryData.loginId,
            businessUnit: this.userData.businessUnit,
            fromDate: this.dateTimeConvertion(this.queryData.fromDate),
            toDate: this.dateTimeConvertion(this.queryData.toDate),
            userType: this.queryData.userType
        };
        this.logQueryService.getGTransactLog(params).then(data => {
            if (data.gtransactLogList) {
                this.domain.securityGroupList = data.gtransactLogList;
            } else {
                this.domain.securityGroupList = [];
            }
            this.mapSource = new DevExpress.data.DataSource({
                store: this.domain.securityGroupList,
                paginate: false
            });
            this.domain.currentRecordIndex = null;
            this.domain.currentSelectedRecord = null;
            this.$state.go("app.accesscontrol.log.loglist");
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

export default logQueryController;