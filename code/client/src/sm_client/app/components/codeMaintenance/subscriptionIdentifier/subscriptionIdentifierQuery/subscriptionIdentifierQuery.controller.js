// LINT_TAG C3C19F5900CDC3CE006F56022B057D94444CDEA24D7442C7A71A2E14FB9277D5
'use strict';
import $log from 'hlog';
import SubscriptionIdentifierController from '../subscriptionIdentifier.controller'

class SubscriptionIdentifierQueryController extends SubscriptionIdentifierController {
    constructor(subscriptionIdentifierQueryService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, $location, $timeout, subscriptionIdentifierService, messageDialogBoxService) {
        super("subscriptionidentifierquery", subscriptionIdentifierQueryService, dataService, $state, subscriptionIdentifierDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.subscriptionIdentifierQueryService = subscriptionIdentifierQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.subscriptionIdentifierService = subscriptionIdentifierService;

        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
            if(this.domain.accessType != "E"){
                this.domain.readOnly = true;
            }
            else{
                this.domain.readOnly = false;
            }
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
    }

    queryData() {
        $log.info('queryData');
        let params = {
            subscriptionIdent: this.domain.queryData.subscriptionIdent,
            subscriptionDesc: this.domain.queryData.subscriptionDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };
        this.subscriptionIdentifierQueryService.getSubscriptionIdentifierList(params)
            .then(data => {
                $log.info('subscriptionIdentifierList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.subscriptionIdentifierList.map(row => {
                        row.tipDefault_ = (row.tipDefault == 'T') ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist');
                }
            });
    }

}

export default SubscriptionIdentifierQueryController;
