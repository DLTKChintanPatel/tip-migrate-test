// LINT_TAG 9F8EEF7DF0B3426AF40B987BFC8181E41124BB4DD7E57ED099B9297F5C168E86
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipMaintenanceListComponent from './ipMaintenanceList.component';
import ipMaintenanceListService from './ipMaintenanceList.svc';

let ipMaintenanceList = angular.module('ipmaintenancelist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmaintenance.ipmaintenancelist', {
                url: '/ipmaintenancelist',
                template: '<ipmaintenancelist></ipmaintenancelist>'
            });
    })
.directive('ipmaintenancelist', ipMaintenanceListComponent)
.factory('ipMaintenanceListService', ipMaintenanceListService.factory);

export default ipMaintenanceList;