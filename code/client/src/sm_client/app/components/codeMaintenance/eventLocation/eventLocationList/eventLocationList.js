// LINT_TAG 664B97016B272573541B8D680CFED0E97F910E422C55198B5E90CDD9A3EEEE26
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import eventLocationListComponent from './eventLocationList.component';
import eventLocationListService from './eventLocationList.svc';

let eventLocationList = angular.module('eventLocationList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.eventlocation.eventlocationlist', {
                url: '/eventlocationlist',
                template: '<eventlocationlist></eventlocationlist>'
            });
    })
    .directive('eventlocationlist', eventLocationListComponent)
    .factory('eventLocationListService', eventLocationListService.factory);

export default eventLocationList;
