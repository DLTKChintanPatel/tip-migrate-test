// LINT_TAG AD1E42F57E6E7DD120729924F2242D0A5B94BF2D6AE4D5890A62101D1C38F025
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