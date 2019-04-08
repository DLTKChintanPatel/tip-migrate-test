// LINT_TAG DBDB584E88845849F608ADFA3D25A5EB65FB50CBFBFAC2671C83207B1B5455E2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import allocationStatusFormViewComponent from './allocationStatusFormView.component';
import allocationStatusFormViewService from './allocationStatusFormView.svc';

let allocationStatusFormView = angular.module('allocationStatusFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.allocationstatus.allocationstatusformview', {
                url: '/allocationstatusformview',
                template: '<allocationstatusformview></allocationstatusformview>'
            });
    })
.directive('allocationstatusformview', allocationStatusFormViewComponent)
.factory('allocationStatusFormViewService', allocationStatusFormViewService.factory);

export default allocationStatusFormView;
