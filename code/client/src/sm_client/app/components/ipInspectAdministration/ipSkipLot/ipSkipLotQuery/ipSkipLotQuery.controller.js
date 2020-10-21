// LINT_TAG A777F69208F1D063773D5056476C0844A17C331946FAE1181161C139733A5762
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';

class IpSkipLotQueryController extends IpSkipLotController {
    constructor(ipSkipLotQueryService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotQuery", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotQueryService = ipSkipLotQueryService;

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

export default IpSkipLotQueryController;
