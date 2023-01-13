// LINT_TAG 1B02EE7BF9D09F5EEFC1D24A45F5B6D36FF59C5CE7A2C2B0A9F6939C9F82DCB4
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeTestInspectController extends ShopFloorExecutionController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor ( name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, $compile, tcDetailService, notificationService) {
        super( name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService, $compile);
        // let self = this;
        // this.$stateParams = $stateParams;
        // $log.info("TestInspect Constructor for[",name,"]");
        // $scope.$on('tip:logout', (event) => {
        //     $log.info("sfeList tip:logout");
        //     self.removeOrAddListeners(false);
        //     var doLogout = self.cleanup("tip:logout");
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         self.logout(true);
        //     } else {
        //         self.springlogout();
        //     }
        // });
    }
}

export default SfeTestInspectController;
