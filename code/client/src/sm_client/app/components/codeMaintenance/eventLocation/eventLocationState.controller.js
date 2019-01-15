// LINT_TAG 404B346DE772E1C183BAB0F0CFB6091DA1B5D700283F0A9D98811D1ADA4D177D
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
