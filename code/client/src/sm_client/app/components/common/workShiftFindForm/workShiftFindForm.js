// LINT_TAG 889623BC48C66841AA0C63446EFE769D38141ADCAA055606F157FD82CA3FA805
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import workShiftFindFormComponent from './workShiftFindForm.component';

let workShiftFindFormModule = angular.module('workShiftFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipworkshiftfindform', workShiftFindFormComponent);

export default workShiftFindFormModule;