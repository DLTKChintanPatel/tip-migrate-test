// LINT_TAG 2EFC857F4A2D6A3C104BA3E77135656E1D10B6218F0329EE89F9F5405AB7CC50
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