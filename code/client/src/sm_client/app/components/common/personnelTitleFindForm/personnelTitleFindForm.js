// LINT_TAG F617B5469C912E9315AE53DA1322C3B7E7D5EE6C22CAA18CE69CB85A9DDAE163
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