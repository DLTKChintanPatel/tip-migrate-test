// LINT_TAG 3B6A0AC65DA5A2A432BB284BE4FBA793E30F4A50C5664F4D55D35A6B58C6584B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import uidFormComponent from './uidForm.component';
import supplierFindForm from '../supplierFindForm/supplierFindForm';
import customerFindForm from '../customerFindForm/customerFindForm';

let uidFormModule = angular.module('uidform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', supplierFindForm.name, customerFindForm.name
])
    .directive('tipuidform', uidFormComponent);

export default uidFormModule;