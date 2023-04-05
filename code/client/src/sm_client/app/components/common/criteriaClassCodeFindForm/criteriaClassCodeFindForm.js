// LINT_TAG FD8AB9636ACA4F446630BCA11302ACA4FBB15575C5149F0BAE907D72BC989C92
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import criteriaClassCodeFindFormComponent from './criteriaClassCodeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let criteriaClassCodeFindFormModule = angular.module('criteriaclasscodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipcriteriaclasscodefindform', criteriaClassCodeFindFormComponent);

export default criteriaClassCodeFindFormModule;
