// LINT_TAG 661A1F2A09C9FCA71AB5187992CB977E0DE3AEEA2719818D018F6CDA5A005876
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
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