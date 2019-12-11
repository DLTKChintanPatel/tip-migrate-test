// LINT_TAG 176133E897CECF98BCF3DD6299D4AF1AE5A47B058269F9DD3B8A7343835E71EB
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeTestInspectController extends ShopFloorExecutionController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor ( name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService ) {
        super( name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService);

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
