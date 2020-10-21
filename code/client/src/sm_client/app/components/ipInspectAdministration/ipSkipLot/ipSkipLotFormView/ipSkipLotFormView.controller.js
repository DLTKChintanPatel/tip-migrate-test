// LINT_TAG 3C97C167C9B6B5C8EF1E85A80C84D183F1FB0C33CAE2191CADF98790882825A5
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';

class IpSkipLotFormViewController extends IpSkipLotController {
    constructor(ipSkipLotFormViewService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotFormView", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddFormVieweners(false);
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

export default IpSkipLotFormViewController;
