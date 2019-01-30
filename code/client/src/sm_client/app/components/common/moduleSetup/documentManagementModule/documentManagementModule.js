'use strict';
import angular from 'angular';
import 'angular-ui-router';
import documentManagementModuleComponent from './documentManagementModule.component';

let documentManagementModule = angular.module('documentManagementModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('documentmanagementmodule', documentManagementModuleComponent);

export default documentManagementModule;