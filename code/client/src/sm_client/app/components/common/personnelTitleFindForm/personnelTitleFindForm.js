// LINT_TAG 656CF2F72DE98EB68CEAFC8C69C1104AD30A041C315CC2C4B56F34B6A53D1491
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