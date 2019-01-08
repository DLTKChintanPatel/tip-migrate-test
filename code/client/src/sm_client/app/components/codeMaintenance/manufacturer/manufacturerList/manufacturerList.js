// LINT_TAG 44C8ACC6936374CE17175F5B5A781EBF9B93541EE103BD06448E42323B8F3FCF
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
