// LINT_TAG 599F414423CED100240687F0278AD1A89F4F2B20B05E9E7B6D75F7A365842609
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RITraceabilityComponent from './RITraceability.component';
import RITraceabilityService from './RITraceability.svc';
import manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
let RITraceability = angular.module('RITraceabilityModal', [
	'ui.router','dx','ngSanitize','app.common','grid',
	manufacturerFindForm.name
])
.directive('ritraceabilitymodal', RITraceabilityComponent)
.factory('RITraceabilityService', RITraceabilityService.factory);

export default RITraceability;