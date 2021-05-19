// LINT_TAG 2A3D2E1BE3F2772F7E637D8572272B18B1407E20988F79F79E07F57C9290186E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import rskTypeListComponent from './rskTypeList.component';
import rskTypeListService from './rskTypeList.svc';

let rskTypeList = angular.module('rskTypeList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypelist', {
                url: '/rsktypelist',
                template: '<rsktypelist></rsktypelist>'
            });
    })
    .directive('rsktypelist', rskTypeListComponent)
    .factory('rskTypeListService', rskTypeListService.factory);

export default rskTypeList;