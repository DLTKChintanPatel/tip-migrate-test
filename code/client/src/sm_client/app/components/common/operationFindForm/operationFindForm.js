// LINT_TAG 364F7C86AE369236E86E2800AEEA6DB873E80D76F98610E913A18A98D08C5089
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import mfgPlanFindForm from '../mfgPlanFindForm/mfgPlanFindForm';
import operationFindFormComponent from './operationFindForm.component';

let operationFindFormModule = angular.module('operationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'mfgplanfindform'
])
    .directive('tipoperationfindform', operationFindFormComponent);

export default operationFindFormModule;