// LINT_TAG 70BCB91A6C7DD434D1BF407FEEAB4C5383E2CD96DAFAB3CEA93DD139C4D87E0D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import inProcessInspectionModuleComponent from './inProcessInspectionModule.component';

let inProcessInspectionModule = angular.module('inProcessInspectionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('inprocessinspectionmodule', inProcessInspectionModuleComponent);

export default inProcessInspectionModule;