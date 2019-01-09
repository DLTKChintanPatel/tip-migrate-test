// LINT_TAG AB126BA00D5D422424BEE29E56CB76F8A156DB6BB76AE2E5FC261F8738C20C5D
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
