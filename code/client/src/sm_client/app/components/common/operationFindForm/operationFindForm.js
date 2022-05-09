// LINT_TAG D7563A23A092B41156D256FDA8BF4CF918AC9CB6E7DCFBE73455BD525DD7C67E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import mfgPlanFindForm from '../mfgPlanFindForm/mfgPlanFindForm';
import findFormSaveQuery from '../findFormSaveQuery/findFormSaveQuery';
import operationFindFormComponent from './operationFindForm.component';

let operationFindFormModule = angular.module('operationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'mfgplanfindform', 'findformsavequery'
])
    .directive('tipoperationfindform', operationFindFormComponent);

export default operationFindFormModule;