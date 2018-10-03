// LINT_TAG 955AE5E3BCBA2A0779602D89AF7FD0F4C4F6E4A1CAAAFE613F26D5D7679DADB7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import workOrderTypeFormViewComponent from './workOrderTypeFormView.component';
import workOrderTypeFormViewService from './workOrderTypeFormView.svc';

let workOrderTypeFormView = angular.module('workOrderTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workordertype.workordertypeformview', {
                url: '/workordertypeformview',
                template: '<workordertypeformview></workordertypeformview>'
            });
    })
.directive('workordertypeformview', workOrderTypeFormViewComponent)
.factory('workOrderTypeFormViewService', workOrderTypeFormViewService.factory);

export default workOrderTypeFormView;