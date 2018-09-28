// LINT_TAG D29CA9F7E76B3A9FF3D3F4D3CCE2C9A88EE2622EA5FB26C10026D115D8F610F7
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