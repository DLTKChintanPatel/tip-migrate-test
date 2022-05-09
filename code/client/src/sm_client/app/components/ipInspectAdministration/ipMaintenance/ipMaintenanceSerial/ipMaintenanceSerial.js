// LINT_TAG E7B87B710CB4E66A64A920FC986C180EC34E6466FE6481B690A57F8A3FB74B0E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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