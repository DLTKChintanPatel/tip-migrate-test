// LINT_TAG 1D193344FF3C9F97E3BC4B016A2E0477EAF005D75B6F6A47106EC81C90B52A82
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
