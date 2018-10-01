// LINT_TAG DBDD95F3F16B47EC1786CCF12C9EBD7C661874FEE9D0D71C5BC6F0A041ECD0D8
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