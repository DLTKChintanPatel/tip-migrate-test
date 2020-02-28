// LINT_TAG 865C9DDA0FE39A29DC2CE454117A697BC1A1BEF6330F658E8D26AD6DF8245852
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