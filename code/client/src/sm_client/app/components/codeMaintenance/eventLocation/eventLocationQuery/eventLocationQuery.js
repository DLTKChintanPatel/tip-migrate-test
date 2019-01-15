// LINT_TAG F687729F28140DB927FDBE6FAD8137B03F802C3F13BB91CBB4E5F0E8867AAF13
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import eventLocationQueryComponent from './eventLocationQuery.component';
import eventLocationQueryService from './eventLocationQuery.svc';

let eventLocationQuery = angular.module('eventLocationQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.eventlocation.eventlocationquery', {
                url: '/eventlocationquery',
                template: '<eventlocationquery></eventlocationquery>'
            });
    })
    .directive('eventlocationquery', eventLocationQueryComponent)
    .factory('eventLocationQueryService', eventLocationQueryService.factory);

export default eventLocationQuery;
