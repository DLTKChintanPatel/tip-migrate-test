// LINT_TAG C3B843E951F1966D6F9C649419E607B515F9711897C2033D52BA35FB3BED8943
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import eventLocationComponent from './eventLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import eventLocationQuery from './eventLocationQuery/eventLocationQuery';
import eventLocationList from './eventLocationList/eventLocationList';
import eventLocationFormView from './eventLocationFormView/eventLocationFormView';
import eventLocationService from './eventLocation.svc';
import eventLocationDomain from './eventLocation.domain';

import 'angular-ui-sortable';
let eventLocation = angular.module('eventLocation', [
        'ui.router',
        'ui.bootstrap',
        eventLocationQuery.name,
        eventLocationList.name,
        eventLocationFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.eventlocation', {
                abstract: true,
                url: '/eventlocation',
                template: '<eventlocation></eventlocation>'
            });
    })
    .directive('eventlocation', eventLocationComponent)
    .factory('eventLocationDomain', eventLocationDomain.factory)
    .factory('eventLocationService', eventLocationService.factory)
export default eventLocation;
