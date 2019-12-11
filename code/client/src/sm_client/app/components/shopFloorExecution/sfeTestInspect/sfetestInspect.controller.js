// LINT_TAG BC38B62916580533E2CC3AE41948374ECAB686AC83BBCF0A3D7538F9B4D471DD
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
