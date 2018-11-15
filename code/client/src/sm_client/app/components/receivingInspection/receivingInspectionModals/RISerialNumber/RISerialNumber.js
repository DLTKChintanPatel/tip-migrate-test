// LINT_TAG 177B16C56FF4ED11BBD77F432256D89E27E19EBCACC5CA65B3F41F5E0204DD0D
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