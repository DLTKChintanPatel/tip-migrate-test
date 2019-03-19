// LINT_TAG B2846B95FBC3D7C3FAE07611A803A8FFA5E42CC0F32DF8836075462AC29172E6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import workOrderOperationStepsFindFormComponent from './workOrderOperationStepsFindForm.component';

let workOrderOperationStepsFindFormModule = angular.module('workOrderOperationStepsFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipworkorderoperationstepsfindform', workOrderOperationStepsFindFormComponent);

export default workOrderOperationStepsFindFormModule;