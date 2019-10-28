// LINT_TAG 53C63857A85402C0C2C665ACEC030FDE06DF5C3AE00C8FC0024AAD4FA6380922
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncWorkOrderSpecificRouterComponent from './ncWorkOrderSpecificRouter.component';
import ncWorkOrderSpecificRouterService from './ncWorkOrderSpecificRouter.svc';

let ncworkorderspecificrouter = angular.module('ncworkorderspecificrouter', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncreports.ncworkorderspecificrouter', {
                //"abstract": true,
                "url":      '/ncworkorderspecificrouter',
                "template": '<ncworkorderspecificrouter></ncworkorderspecificrouter>'
            });
    })
    .directive('ncworkorderspecificrouter', ncWorkOrderSpecificRouterComponent)
    .factory('ncWorkOrderSpecificRouterService', ncWorkOrderSpecificRouterService.factory);
export default ncworkorderspecificrouter;