// LINT_TAG 325183046595C88CC60D9CCA1AD916C87AC51244B91C008A6D260F7A9A2DE456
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
