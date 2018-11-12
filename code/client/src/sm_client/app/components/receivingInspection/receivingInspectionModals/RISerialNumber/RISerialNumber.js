// LINT_TAG 7EBCAF1D121F5027F43859BD0433229A03B3F19F14DCBA324F040886C7EB7783
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RISerialNumberComponent from './RISerialNumber.component';
import RISerialNumberService from './RISerialNumber.svc';

let RISerialNumber = angular.module('RISerialNumberModal', [
	'ui.router','dx','ngSanitize','app.common','grid'
])
.directive('riserialnumbermodal', RISerialNumberComponent)
.factory('RISerialNumberService', RISerialNumberService.factory);

export default RISerialNumber;