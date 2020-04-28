// LINT_TAG 993D15C2943B527D761725A6D7DB19EB3A4376D2F757270119A1AF607BB6934B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import mfgPlanFindForm from '../mfgPlanFindForm/mfgPlanFindForm';
import findFormSaveQuery from '../findFormSaveQuery/findFormSaveQuery';
import operationFindFormComponent from './operationFindForm.component';

let operationFindFormModule = angular.module('operationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'mfgplanfindform', 'findformsavequery'
])
    .directive('tipoperationfindform', operationFindFormComponent);

export default operationFindFormModule;