// LINT_TAG B635BBE948C300958AC91159656F8A3E0BE88590C097BA322DD15D510B586718
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import binLocationFindFormComponent from './binLocationFindForm.component';

let binLocationFindFormModule = angular.module('binlocationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipbinlocationfindform', binLocationFindFormComponent);

export default binLocationFindFormModule;