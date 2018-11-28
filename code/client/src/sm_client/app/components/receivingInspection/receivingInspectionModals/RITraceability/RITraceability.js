// LINT_TAG 2E7A9E65B2DD35AE256132EB9F896AF1AAC0349E0CB659D2FAF261B306DA9E5C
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