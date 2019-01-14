// LINT_TAG 8E68C60EC73FC0636B26E037DFB3654A193AE27BF675C4025FC138467A014D2D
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
