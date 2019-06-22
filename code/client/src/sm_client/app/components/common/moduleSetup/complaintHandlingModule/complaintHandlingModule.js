'use strict';
import angular from 'angular';
import 'angular-ui-router';
import complaintHandlingModuleComponent from './complaintHandlingModule.component';

let complaintHandlingModule = angular.module('complaintHandlingModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('complainthandlingmodule', complaintHandlingModuleComponent);

export default complaintHandlingModule;