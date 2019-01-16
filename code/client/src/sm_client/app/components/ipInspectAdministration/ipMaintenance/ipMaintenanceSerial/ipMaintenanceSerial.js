// LINT_TAG CA82C30C90960B73AD41C5EA3989467E54002F9D9B0D3A4A8A50B65D7A6C79FD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipMaintenanceSerialComponent from './ipMaintenanceSerial.component';
import ipMaintenanceSerialService from './ipMaintenanceSerial.svc';

let ipMaintenanceSerial = angular.module('ipmaintenanceserial', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmaintenance.ipmaintenanceserial', {
                url: '/ipmaintenanceserial',
                template: '<ipmaintenanceserial></ipmaintenanceserial>'
            });
    })
.directive('ipmaintenanceserial', ipMaintenanceSerialComponent)
.factory('ipMaintenanceSerialService', ipMaintenanceSerialService.factory);

export default ipMaintenanceSerial;