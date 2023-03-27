// LINT_TAG 4AD75DB834D6A7F4A94A32134FF3CDFF4C648AD7492DC19A211C005EA0B07A63
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import changeManagementModuleComponent from './changeManagementModule.component';

let changeManagementModule = angular.module('changeManagementModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
    .directive('changemanagementmodule', changeManagementModuleComponent);

export default changeManagementModule;