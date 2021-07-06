// LINT_TAG B6EFE20AA5E672EFF23F26586FF3B54F09187C67BA71E0A94198129CE6A7500F
'use strict';
import $log from 'hlog';
import SampleMethodToSampleSizeController from '../sampleMethodToSampleSize.controller';
//import { classificationCodeFindForm } from '../../../common/classificationCodeFindForm/classificationCodeFindForm.controller';

class SampleMethodToSampleSizeQueryController extends SampleMethodToSampleSizeController {
    constructor(sampleMethodToSampleSizeService, dataService, sampleMethodToSampleSizeDomain, $state, $stateParams, $q, $scope, $location, $timeout, sampleMethodToSampleSizeQueryService, messageDialogBoxService) {
        super('sampleMethodToSampleSizeQuery', sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeQueryService = sampleMethodToSampleSizeQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.domain.screenReadOnly = this.domain.accessType != 'E';

        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("comminCrit tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }
    activate() {
        super.activate();
    }

    queryOk() {
        let params = {
            "planCode":     this.domain.query.planCode,
            "planName":     this.domain.query.planName,
            "appliesToRi":  this.domain.query.appliesToRi ? 'T' : this.domain.query.appliesToRi === false ? 'F' : null,
            "appliesToIp":  this.domain.query.appliesToIp ? 'T' : this.domain.query.appliesToIp === false ? 'F' : null,
            "businessUnit": this.userData.businessUnit
        };
        this.sampleMethodToSampleSizeQueryService.getFullSampleMethodListForCodeMaintenance(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.sampleMethodList;
                this.domain.sampleMethodListData = angular.copy(this.domain.originalGridData);
                this.domain.currentSampleMethodGridResults = this.domain.sampleMethodListData;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.$state.go('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizelist');
            }
        });
    }

    queryClear() {
        this.domain.query = {};
    }
}

export default SampleMethodToSampleSizeQueryController;
