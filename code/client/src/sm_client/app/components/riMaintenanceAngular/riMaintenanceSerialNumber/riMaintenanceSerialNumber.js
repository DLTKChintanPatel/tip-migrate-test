// LINT_TAG 359C433DC5457F2FE8D054BA31428582FFF86C58127571DDDE36AD3FD665F12
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceSerialNumberComponent from './riMaintenanceSerialNumber.component';
import riMaintenanceSerialNumberService from './riMaintenanceSerialNumber.svc';

let riMaintenanceSerialNumber = angular.module('riMaintenanceSerialNumberModal', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .directive('rimaintenanceserialnumbermodal', riMaintenanceSerialNumberComponent)
    .factory('riMaintenanceSerialNumberService', riMaintenanceSerialNumberService.factory);

export default riMaintenanceSerialNumber;
