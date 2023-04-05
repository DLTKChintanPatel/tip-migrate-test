// LINT_TAG 1D730776B13720EB37C32148737AB41C59B92B271A1E13C0DF452DB542340B0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import toolTypeFindFormComponent from './toolTypeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let toolTypeFindFormModule = angular.module('tooltypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tiptooltypefindform', toolTypeFindFormComponent);

export default toolTypeFindFormModule;