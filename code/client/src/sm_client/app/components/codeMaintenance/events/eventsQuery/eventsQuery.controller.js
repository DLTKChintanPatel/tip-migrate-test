// LINT_TAG 54F7148B7F58FDF99080191B0C7BF13C0025674D92439C46DE959EE5886AA83B
'use strict';
import $log from 'hlog';
import EventsController from '../events.controller';

class EventsQueryController extends EventsController {
    constructor(eventsQueryService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super(eventsQueryService, dataService, $state, eventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.eventsQueryService = eventsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = eventsdomain;
    }

    clearQuery() {
        this.domain.queryData = {};
    }

    queryData() {
        let params = {
            "eventType":    this.domain.queryData.eventType,
            "description":  this.domain.queryData.description,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getEventList( params )
            .then( data => {
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.activeQuery = this.domain.active;
                    this.domain.originalGridData = data.data.eventList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default EventsQueryController;
