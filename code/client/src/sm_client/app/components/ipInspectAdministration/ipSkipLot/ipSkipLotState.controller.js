// LINT_TAG D363F04D6B8A1FB45020130D1F5F12812668F6215515B1C64F74F615CA20D39F
'use strict';
import IpSkipLotController from './ipSkipLot.controller';

class IpSkipLotStateController extends IpSkipLotController {
    constructor(dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super('ipSkipLot', ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default IpSkipLotStateController;
