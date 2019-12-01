// LINT_TAG C91C3309BCC2AD1FA7498B730AB9A5BD1A34B062756C8DE6F5435A8205896EAE
'use strict';
import EventLocationController from './eventLocation.controller';

class EventLocationStateController extends EventLocationController {
    constructor(dataService, eventLocationDomain, eventLocationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('eventLocation', eventLocationService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default EventLocationStateController;
