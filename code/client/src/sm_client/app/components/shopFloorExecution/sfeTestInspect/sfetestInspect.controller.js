// LINT_TAG E694677DC098545B0204BE8206D699CE53ED696EF53EB5E963EBC50991349EC9
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeTestInspectController extends ShopFloorExecutionController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor ( name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationservice ) {
        super( name, dataService, shopfloorexecutiondomain, shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationservice);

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
