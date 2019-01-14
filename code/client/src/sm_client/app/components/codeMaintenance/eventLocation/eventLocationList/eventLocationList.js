// LINT_TAG 13AE846C4CDC8EEC9C19993F43C844B3AD1A89123866D25291797602992140AE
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
