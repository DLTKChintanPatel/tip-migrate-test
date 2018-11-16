// LINT_TAG 212772B378B3135FC245D950D78020C37849EAAE8911DB57BF1811DB56D8AA0B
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