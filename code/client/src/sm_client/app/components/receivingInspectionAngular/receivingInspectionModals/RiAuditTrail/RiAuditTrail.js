// LINT_TAG 9957DE0752E1E5F22B36976FCED4F40BEA40B34BC3CBAECB4C92E0633B3040DC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RiAuditTrailComponent from './RiAuditTrail.component';
import RiAuditTrailService from './RiAuditTrail.svc';

let RiAuditTrail = angular.module('RiAuditTrailModal', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .directive('riaudittrailmodal', RiAuditTrailComponent)
    .factory('RiAuditTrailService', RiAuditTrailService.factory);

export default RiAuditTrail;
