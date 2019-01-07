// LINT_TAG 71E7BCD529F18F1ED9663F6773B852ED63554DCF0D8AC6D49CDAC68ADC7F07E8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import manufacturerListComponent from './manufacturerList.component';
import manufacturerListService from './manufacturerList.svc';

let manufacturerList = angular.module('manufacturerList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturer.manufacturerlist', {
                url: '/manufacturerlist',
                template: '<manufacturerlist></manufacturerlist>'
            });
    })
    .directive('manufacturerlist', manufacturerListComponent)
    .factory('manufacturerListService', manufacturerListService.factory);

export default manufacturerList;
