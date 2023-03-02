// LINT_TAG E710B0A0E3E129169FA520F8BA241FFDE1B4B279CCC981066C57F0774928003C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riTraceableElementSelectComponent from './riTraceableElementSelect.component';
import riTraceableElementSelectService from './riTraceableElementSelect.svc';

let riTraceableElementSelect = angular.module('riTraceableElementSelectModal', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .directive('ritraceableelementselectmodal', riTraceableElementSelectComponent)
    .factory('riTraceableElementSelectService', riTraceableElementSelectService.factory);

export default riTraceableElementSelect;