// LINT_TAG 9934662EBC335720C77DFB51AAD1897859A0B17033751B088BBAD0642E703B67
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import countryCodeFindFormComponent from './countryCodeFindForm.component';

let countryCodeFindFormModule = angular.module('countrycodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipcountrycodefindform', countryCodeFindFormComponent);

export default countryCodeFindFormModule;