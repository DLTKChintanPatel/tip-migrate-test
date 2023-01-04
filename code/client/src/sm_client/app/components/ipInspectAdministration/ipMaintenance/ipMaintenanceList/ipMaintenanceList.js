// LINT_TAG 2E22C082C0374DDC17E028F3C6406F0E4DA4702E10A98D6538C721269CC7DE5F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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