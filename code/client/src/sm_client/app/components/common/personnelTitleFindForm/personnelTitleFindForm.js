// LINT_TAG 29B9FC54BE1D871A82DB7C1234CEB917A64427401D3F9113A017DBD8C0DA7543
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import personnelTitleFindFormComponent from './personnelTitleFindForm.component';

let personnelTitleFindFormModule = angular.module('personnelTitleFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tippersonneltitlefindform', personnelTitleFindFormComponent);

export default personnelTitleFindFormModule;