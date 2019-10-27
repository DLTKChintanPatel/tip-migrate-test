// LINT_TAG 82C3F00F209A691AAAA91B00AC9335ECC94DD53F7B1DD8FD1D1D542040927DD2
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
                "url": '/ncworkorderspecificrouter',
                "template": '<ncworkorderspecificrouter></ncworkorderspecificrouter>'
            });
    })
    .directive('ncworkorderspecificrouter', ncWorkOrderSpecificRouterComponent)
    .factory('ncWorkOrderSpecificRouterService', ncWorkOrderSpecificRouterService.factory);
export default ncworkorderspecificrouter;