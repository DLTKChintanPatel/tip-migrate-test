// LINT_TAG E80F074A5BF42E11CA83E9445232E535D14A53B31508663C7533CEE52F2678C0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RiAuditTrailComponent from './RiAuditTrail.component';
import RiAuditTrailService from './RiAuditTrail.svc';

let RiAuditTrail = angular.module('RiAuditTrailModal', [
	'ui.router','dx','ngSanitize','app.common','grid'
])
.directive('riaudittrailmodal', RiAuditTrailComponent)
.factory('RiAuditTrailService', RiAuditTrailService.factory);

export default RiAuditTrail;
