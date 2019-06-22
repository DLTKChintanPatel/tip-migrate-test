// LINT_TAG 36EA376F71161A5E44FCB04DFEDFC293DD43EAE9B30DF06E73AEA1DAED1AC5C0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chVoidComplaintListComponent from './chVoidComplaintList.component';
import chVoidComplaintListService from './chVoidComplaintList.svc';

let chVoidComplaintList = angular.module('chVoidComplaintList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chvoidcomplaint.chvoidcomplaintlist', {
                url: '/chvoidcomplaintlist',
                template: '<chvoidcomplaintlist></chvoidcomplaintlist>'
            });
    })
    .directive('chvoidcomplaintlist', chVoidComplaintListComponent)
    .factory('chVoidComplaintListService', chVoidComplaintListService.factory);

export default chVoidComplaintList;
