// LINT_TAG 904486F35C26E387DFEA6A0F1F01C134D11C5F2A6878E94C60B6621FB0B79187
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
        this.transactionLogQueryService = transactionLogQueryService;
        this.userData = this.dataService.getUser().getUserData();
        if(!$state.previousState.name.includes("app.accesscontrol.transactionlog")){
            this.domain.clear();
        }

        this.transactionType = ["", "Internal", "Supplier"];
    }

    clearQuery(){
        this.domain.queryData = {};
    }

    queryData() {
        let params = {
            fromDate: this.dateToFrmtDate(this.queryData.fromDate),
            toDate: this.dateToFrmtDate(this.queryData.toDate),
            loginId: this.queryData.loginId,
            transactionType: this.queryData.transactionType,
            businessUnit: this.userData.businessUnit
        };
        this.transactionLogQueryService.getSecurityGroupQueryResult(params).then(data => {
            if (data.securityGroupList) {
                this.domain.securityGroupList = data.securityGroupList;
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