'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import amTypeListComponent from './amTypeList.component';
import amTypeListService from './amTypeList.svc';

let amTypeList = angular.module('amTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypelist', {
                url: '/amtypelist',
                template: '<amtypelist></amtypelist>'
            });
    })
    .directive('amtypelist', amTypeListComponent)
    .factory('amTypeListService', amTypeListService.factory);

export default amTypeList;