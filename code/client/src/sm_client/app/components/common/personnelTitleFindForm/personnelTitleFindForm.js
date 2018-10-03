// LINT_TAG E1051E470C308ADA606C3189622D30787C048A535922A117759BCCCF43327EFE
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