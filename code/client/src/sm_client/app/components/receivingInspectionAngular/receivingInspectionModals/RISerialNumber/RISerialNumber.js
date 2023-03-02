// LINT_TAG 7EA394A1BCEED319F315BB9E5D3CD77CE179634A0D2BC67E542AB4F61FE539B6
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