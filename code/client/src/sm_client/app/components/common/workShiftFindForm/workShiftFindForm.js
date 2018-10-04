// LINT_TAG 7337EC36A250C2E0F3951DEAD6BCD150B4DA2074EE3598BA0EAE4F36DF421AF2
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