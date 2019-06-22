// LINT_TAG A6993A4E76DECC70B386380B4A035AFC5F2AA4B54245C5C4220C4018EC1CDC61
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
