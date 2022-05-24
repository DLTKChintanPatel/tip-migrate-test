'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import workCenterQueryComponent from './workCenterQuery.component';
import workCenterQueryService from './workCenterQuery.svc';

let workCenterQuery = angular.module('workCenterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workcenter.workcenterquery', {
                url: '/workcenterquery',
                template: '<workcenterquery></workcenterquery>'
            });
    })
.directive('workcenterquery', workCenterQueryComponent)
.factory('workCenterQueryService', workCenterQueryService.factory);

export default workCenterQuery;