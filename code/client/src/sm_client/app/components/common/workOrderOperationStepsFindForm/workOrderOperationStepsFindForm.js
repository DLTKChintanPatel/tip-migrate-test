// LINT_TAG C1ED032601AD200DB0E3FF79B67BFA4797C6BA4D5B66591BB7024EE424A452B6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import workOrderOperationStepsFindFormComponent from './workOrderOperationStepsFindForm.component';

let workOrderOperationStepsFindFormModule = angular.module('workOrderOperationStepsFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipworkorderoperationstepsfindform', workOrderOperationStepsFindFormComponent);

export default workOrderOperationStepsFindFormModule;