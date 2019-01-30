// LINT_TAG 7AA66FE82C0C030334878F91CB8DCA5BB3D52D96F9F5C652F0D3A10D6A798C55
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import documentManagementModuleComponent from './documentManagementModule.component';

let documentManagementModule = angular.module('documentManagementModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('documentmanagementmodule', documentManagementModuleComponent);

export default documentManagementModule;