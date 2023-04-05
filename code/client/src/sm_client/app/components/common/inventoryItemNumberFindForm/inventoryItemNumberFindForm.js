// LINT_TAG 377E0FC8932EC28A549D540AB96FE6AD704439BE2A531CD4388CE7ADEA241C2F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import inventoryItemNumberFindFormComponent from './inventoryItemNumberFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let inventoryItemNumberFindFormModule = angular.module('inventoryitemnumberfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipinventoryitemnumberfindform', inventoryItemNumberFindFormComponent);

export default inventoryItemNumberFindFormModule;