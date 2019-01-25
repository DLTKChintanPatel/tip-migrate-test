'use strict';
import angular from 'angular';
import 'angular-ui-router';
import receivingInspectionModuleComponent from './receivingInspectionModule.component';

let receivingInspectionModule = angular.module('receivingInspectionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('receivinginspectionmodule', receivingInspectionModuleComponent);

export default receivingInspectionModule;