// LINT_TAG A76713A8B8BCF2621774C51A9D83EEB1AE1BD4A14908F8A1EFE478D7B055656C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import inProcessInspectionModuleComponent from './inProcessInspectionModule.component';

let inProcessInspectionModule = angular.module('inProcessInspectionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('inprocessinspectionmodule', inProcessInspectionModuleComponent);

export default inProcessInspectionModule;