// LINT_TAG E99AD22EB4D1A7C0330FB320441F43C796BD22FD2FC643A603C9B75F7760C2A8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import eventLocationComponent from './eventLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
