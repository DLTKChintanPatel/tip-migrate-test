// LINT_TAG 2201C573DB5430991D6F003F20B076847C1B49B41CB30A2828BBBFE849C605AC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import skillValidationComponent from './skillValidation.component';

let skillValidationModule = angular.module('skillvalidation', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
.directive('tipskillvalidation', skillValidationComponent);

export default skillValidationModule;