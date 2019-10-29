// LINT_TAG 6B0D105D34068F220EAAC2C9CC2EFA716F826CEA83B3100F37CA3275AA60170D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncWorkOrderSpecificRouterComponent from './ncWorkOrderSpecificRouter.component';
import ncWorkOrderSpecificRouterService from './ncWorkOrderSpecificRouter.svc';
import workOrderFindFormModule from '../../../../common/workOrderFindForm/workOrderFindForm';

let ncworkorderspecificrouter = angular.module('ncworkorderspecificrouter', [
    'ui.router',
    'ui.bootstrap',
    workOrderFindFormModule.name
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