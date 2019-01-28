// LINT_TAG F031599821BDC0CF33E404FE7EE7CF435670EF1B744EBD6C6FE3966C5CBAA3FD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import correctiveActionModuleComponent from './correctiveActionModule.component';

let correctiveActionModule = angular.module('correctiveActionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('correctiveactionmodule', correctiveActionModuleComponent);

export default correctiveActionModule;