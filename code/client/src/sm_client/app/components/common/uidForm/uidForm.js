// LINT_TAG 6EA9467D099EE35AEC9832AC02073F3F3D13D743A0CAD4A2FE6EEC2FD499F3E7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import uidFormComponent from './uidForm.component';
import supplierFindForm from '../supplierFindForm/supplierFindForm';
import customerFindForm from '../customerFindForm/customerFindForm';

let uidFormModule = angular.module('uidform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', supplierFindForm.name, customerFindForm.name
])
    .directive('tipuidform', uidFormComponent);

export default uidFormModule;