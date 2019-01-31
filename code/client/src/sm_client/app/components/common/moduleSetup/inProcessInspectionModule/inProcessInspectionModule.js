// LINT_TAG D735F0F10A75A772D4DBC9EBBFE0BD3D9A3571671C68F07C27E646CE00D8402D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import inProcessInspectionModuleComponent from './inProcessInspectionModule.component';

let inProcessInspectionModule = angular.module('inProcessInspectionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('inprocessinspectionmodule', inProcessInspectionModuleComponent);

export default inProcessInspectionModule;