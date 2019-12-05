// LINT_TAG 5FC28B6AE7A57041BE16DA0E1BDD1A6F4AD2E2F1DD7E2028D5C248601E78FB98
'use strict';
import $log from 'hlog';
import EventLocationController from '../eventLocation.controller';

class EventLocationQueryController extends EventLocationController {
    constructor(eventLocationQueryService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $location, $timeout, eventLocationService, messageDialogBoxService) {
        super("eventLocationQuery", eventLocationService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.eventLocationQueryService = eventLocationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.eventLocationService = eventLocationService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.eventlocation")) {
            this.domain.clear();
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "eventLocation": this.domain.queryData.eventLocation,
            "eventLocDesc":  this.domain.queryData.eventLocDesc,
            "rStatus":       this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
        };
        this.eventLocationQueryService.getEventLocationList(params)
            .then(data => {
                $log.info('eventLocationList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.eventLocationList.map(row => {
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.eventlocation.eventlocationlist');
                }
            });
    }
}

export default EventLocationQueryController;
