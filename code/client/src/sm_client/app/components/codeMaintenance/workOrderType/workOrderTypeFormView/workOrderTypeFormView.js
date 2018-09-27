// LINT_TAG 49377A6060C3DA16BFB042CD0A7DE4B7FA310A356B617A43480051908D6E0D3B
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