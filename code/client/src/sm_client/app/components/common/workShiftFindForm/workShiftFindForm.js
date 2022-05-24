// LINT_TAG 773FE5D319F660ECE0043613F57A9172B6C8EB803BCD7D48483FBCE7882A418C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import workShiftFindFormComponent from './workShiftFindForm.component';

let workShiftFindFormModule = angular.module('workShiftFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipworkshiftfindform', workShiftFindFormComponent);

export default workShiftFindFormModule;