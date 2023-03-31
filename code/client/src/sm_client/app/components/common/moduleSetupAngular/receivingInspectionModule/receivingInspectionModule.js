// LINT_TAG 46768340D5F8C8DD3C2FFBEE55B68E288CBBA1CEDA63089D039D508B10336666
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import receivingInspectionModuleComponent from './receivingInspectionModule.component';

let receivingInspectionModule = angular.module('receivingInspectionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('receivinginspectionmodule', receivingInspectionModuleComponent);

export default receivingInspectionModule;