// LINT_TAG 59F15659529ABACDAB0AEDC14703A98E9713798C23587C1E87E545957C81793D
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