// LINT_TAG 63E159811C6810D9906762CA0FA3E66146C1901516EDC0856A62B6B93C731E88
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceSerialNumberComponent from './riMaintenanceSerialNumber.component';
import riMaintenanceSerialNumberService from './riMaintenanceSerialNumber.svc';

let riMaintenanceSerialNumber = angular.module('riMaintenanceSerialNumberModal', [
	'ui.router','dx','ngSanitize','app.common','grid'
])
.directive('rimaintenanceserialnumbermodal', riMaintenanceSerialNumberComponent)
.factory('riMaintenanceSerialNumberService', riMaintenanceSerialNumberService.factory);

export default riMaintenanceSerialNumber;
