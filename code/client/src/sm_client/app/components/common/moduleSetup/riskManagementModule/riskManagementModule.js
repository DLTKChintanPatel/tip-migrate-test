// LINT_TAG 4AD75DB834D6A7F4A94A32134FF3CDFF4C648AD7492DC19A211C005EA0B07A63
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import riskManagementModuleComponent from './riskManagementModule.component';

let riskManagementModule = angular.module('riskManagementModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
    .directive('riskmanagementymodule', riskManagementModuleComponent);

export default riskManagementModule;