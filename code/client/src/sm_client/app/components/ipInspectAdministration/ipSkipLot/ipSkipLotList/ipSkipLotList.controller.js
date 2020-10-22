// LINT_TAG E0C97AE91E22435B031748C8983E83F1BBBDAE657EEA0A24ACDA7AA55F4261A7
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';

class IpSkipLotListController extends IpSkipLotController {
    constructor(ipSkipLotFormViewService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotFormView", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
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

export default IpSkipLotListController;
