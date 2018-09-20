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