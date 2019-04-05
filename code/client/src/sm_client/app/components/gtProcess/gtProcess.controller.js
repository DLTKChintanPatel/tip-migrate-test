// LINT_TAG 65882ADC44F7370E19161A99E221EBA7E408F533277D310C3256D8FAB988D562
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class GtProcessController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.name = "gtProcess";
        this.dataService = dataService;
        this.domain = gtprocessdomain;
        this.gtProcessService = gtprocessservice;
        this.$stateParams = $stateParams;
        this.timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        $log.info("userData: ", this.userData);

        this.activate();
    }

    activate() {
        super.activate();
        this.getGtType();
    }

    getGtType() {
        let params = {
            gtType: this.userData.gtData.gtype,
            businessUnit: this.userData.businessUnit
        }
        return this.dataService.getGtType(params)
            .then(data => {
                data = angular.copy(data.data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#gtWarn').modal('show');
                } else {
                    this.domain.gtType = this.gtType;
                }
            })
    }

}

export default GtProcessController;