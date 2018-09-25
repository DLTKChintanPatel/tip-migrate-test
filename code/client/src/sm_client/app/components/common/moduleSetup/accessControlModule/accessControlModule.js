// LINT_TAG 82E62B0CE2E06D34CB3967479A111CD1A33B3054458B674182CC9B49D52FE5BA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import accessControlModuleComponent from './accessControlModule.component';

let accessControlModule = angular.module('accessControlModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('accesscontrolmodule', accessControlModuleComponent);

export default accessControlModule;