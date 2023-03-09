// LINT_TAG D9C21A6661D244C20FED8466D8DA46F87BE2FF247E181C3D3C2884CCF168C62B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sourceCreateComponent from './sourceCreate.component.js';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import PoNumberFindForm from '../../common/poNumberFindForm/poNumberFindForm';
import ManufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let sourceCreate = angular.module('sourcecreate', [
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    'app.common',
    SupplierFindForm.name,
    PoNumberFindForm.name,
    ManufacturerFindForm.name,
    infoDrilldownForm.name
])
.directive('tipsourcecreate', sourceCreateComponent);

export default sourceCreate;
