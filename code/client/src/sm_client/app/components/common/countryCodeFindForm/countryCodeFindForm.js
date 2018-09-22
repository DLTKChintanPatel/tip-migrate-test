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