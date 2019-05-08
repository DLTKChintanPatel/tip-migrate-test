// LINT_TAG E1CCE0D45EC09649CFA4709644DD985A92957D86F6200EFE08A3554CC6DBCF4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import criteriaClassCodeFindFormComponent from './criteriaClassCodeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let criteriaClassCodeFindFormModule = angular.module('criteriaclasscodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipcriteriaclasscodefindform', criteriaClassCodeFindFormComponent);

export default criteriaClassCodeFindFormModule;
