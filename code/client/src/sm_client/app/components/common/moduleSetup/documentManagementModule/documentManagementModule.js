// LINT_TAG 640C7A444F9D0C5AE3F50AB8B2C0728A92014F549B0525C20DB39210B85A0575
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import documentManagementModuleComponent from './documentManagementModule.component';

let documentManagementModule = angular.module('documentManagementModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('documentmanagementmodule', documentManagementModuleComponent);

export default documentManagementModule;