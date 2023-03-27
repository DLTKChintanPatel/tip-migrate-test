'use strict';
import angular from 'angular';
import 'angular-ui-router';
import auditManagementModuleComponent from './auditManagementModule.component';

let auditManagementModule = angular.module('auditManagementModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('auditmanagementmodule', auditManagementModuleComponent);

export default auditManagementModule;