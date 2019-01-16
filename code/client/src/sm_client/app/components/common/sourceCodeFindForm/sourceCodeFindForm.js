// LINT_TAG 9D8899DF78699A9C02D27CAB1399919DF8488B5265F015EBBB6379A9A967D673
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import sourceCodeFindFormComponent from './sourceCodeFindForm.component';

let sourceCodeFindFormModule = angular.module('sourceCodeFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsourcecodefindform', sourceCodeFindFormComponent);

export default sourceCodeFindFormModule;