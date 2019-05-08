'use strict';
import masterDataController from './../../masterData.controller';

class mdWorkOrderApprovalsController extends masterDataController {
    constructor(woBOMService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('mdWorkOrderApprovals', dataService, mdworkorderdomain, woBOMService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();

        this.approvalViewOnly = true;

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }
}

export default mdWorkOrderApprovalsController;
