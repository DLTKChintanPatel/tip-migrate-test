// LINT_TAG 89A354C152B18E3B80DCB20F40D3D4C44923AD8293B2A6896B7FB932E56D3662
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
