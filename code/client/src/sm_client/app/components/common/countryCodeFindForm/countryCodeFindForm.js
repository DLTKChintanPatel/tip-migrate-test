// LINT_TAG 4F384EF8233BC4D9AFDE7C68CC7E243E1DB8F9335B94716F93F10D80CAB97B50
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import countryCodeFindFormComponent from './countryCodeFindForm.component';

let countryCodeFindFormModule = angular.module('countrycodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipcountrycodefindform', countryCodeFindFormComponent);

export default countryCodeFindFormModule;