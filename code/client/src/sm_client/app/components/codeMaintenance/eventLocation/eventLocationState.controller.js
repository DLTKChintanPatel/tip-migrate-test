// LINT_TAG 5B6972E30CC23F6BF277C464F1A5F4F3FFBBB7749839AFD74A6E79DFD7CFEAB0
'use strict';
import EventLocationController from './eventLocation.controller'

class EventLocationStateController extends EventLocationController {
    constructor(dataService, eventLocationDomain, eventLocationService, $state, $stateParams, $q, $scope, $timeout) {
        super('eventLocation', eventLocationService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default EventLocationStateController;
