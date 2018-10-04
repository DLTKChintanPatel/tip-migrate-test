// LINT_TAG 472518BECA72CED09E3D5930851B743A21AA43E3B89F69F3E3BE403737C3D459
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