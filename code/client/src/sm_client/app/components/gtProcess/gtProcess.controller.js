// LINT_TAG 29299B5DE5D2ABD5B8075CE4A4B232AF09B9FC2DDDE43342C091FE89441B2239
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
    }


}

export default GtProcessController;