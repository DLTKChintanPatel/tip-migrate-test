// LINT_TAG 171314EDB34366F237FFF8F450739EB82F84533EEBCEC66968B0F2A1E53A578F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riSelectSIComponent from './riSelectSI.component';
import riSelectSIService from './riSelectSI.svc';

let riSelectSI = angular.module('riSelectSI', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .directive('riselectsimodal', riSelectSIComponent)
    .factory('riSelectSIService', riSelectSIService.factory);

export default riSelectSI;
