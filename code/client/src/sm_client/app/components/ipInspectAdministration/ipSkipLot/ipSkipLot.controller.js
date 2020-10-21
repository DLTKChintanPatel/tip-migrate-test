// LINT_TAG BB0909C5F7130739500E4D25AF271834E20DDB97D4700911EF26335377D7008C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpSkipLotController extends ComponentController {
    constructor(name, ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.ipSkipLotService = ipSkipLotService;
        this.dataService = dataService;
        this.domain = ipSkipLotDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        $log.info("IiSkipLot:", this);
        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        let self = this;
        this.scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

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

        super.activate();
    }
}

export default IpSkipLotController;
