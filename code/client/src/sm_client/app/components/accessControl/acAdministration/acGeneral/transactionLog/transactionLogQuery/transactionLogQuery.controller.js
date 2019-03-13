// LINT_TAG 46E3509D1E144C410DEABCC7D027C327C1589369C4E01A0FEB7BC5217E204FA4
'use strict';
//import $log from 'hlog';
import transactionLogController from '../transactionLog.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
class transactionLogQueryController extends transactionLogController {
    constructor(transactionLogQueryService, dataService, $state, transactionlogdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('transactionLogQuery', dataService, transactionlogdomain, transactionLogQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = transactionlogdomain;
        this.queryData = {};
        this.queryData.fromDate;
        this.queryData.toDate;
        this.transactionLogQueryService = transactionLogQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.transactionType = ["", "Internal", "Supplier"];
    }

    clearQuery() {
        this.queryData = {};
    }

    getGTransactLogQuery() { 
        let params = {
            loginId: this.queryData.loginId,
            businessUnit: this.userData.businessUnit,
            fromDate: this.queryData.fromDate,
            toDate: this.queryData.toDate,
            //fromDate: this.dateTimeConvertion(this.queryData.fromDate),
            //toDate: this.dateTimeConvertion(this.queryData.toDate),
            userType: this.queryData.userType
        };
        this.transactionLogQueryService.getGTransactLog(params).then(data => {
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
            this.$state.go("app.accesscontrol.transactionlog.transactionloglist");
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

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.queryData.loginId = rows[0].loginId;
    }
}

export default transactionLogQueryController;