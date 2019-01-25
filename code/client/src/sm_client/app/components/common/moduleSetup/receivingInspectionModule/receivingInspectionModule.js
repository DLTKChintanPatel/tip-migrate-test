// LINT_TAG 54F0BF213D5B7FDFFF4A5E9DF98D2B420259DB182E67D8A447FD11099B891360
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import receivingInspectionModuleComponent from './receivingInspectionModule.component';

let receivingInspectionModule = angular.module('receivingInspectionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('receivinginspectionmodule', receivingInspectionModuleComponent);

export default receivingInspectionModule;