// LINT_TAG F00E2403FA3DEE1530F632376CE5590C44C7FBF712A9DFB92A350F7A2DB92E91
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