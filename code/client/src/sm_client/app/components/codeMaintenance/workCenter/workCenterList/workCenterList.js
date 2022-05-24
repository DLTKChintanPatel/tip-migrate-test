'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import workCenterListComponent from './workCenterList.component';
import workCenterListService from './workCenterList.svc';

let workCenterList = angular.module('workCenterList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workcenter.workcenterlist', {
                url: '/workcenterlist',
                template: '<workcenterlist></workcenterlist>'
            });
    })
.directive('workcenterlist', workCenterListComponent)
.factory('workCenterListService', workCenterListService.factory);

export default workCenterList;