// LINT_TAG 919456650B6B40855CBB2FB9A9139ECFCE8EC696D2A4521F47BE34062C89DDED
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
