// LINT_TAG 8E9EE481C80C98937432B1ABA2261B13E2FC4C2F46AF47C2FF594F5491557A67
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

let uidFormModule = angular.module('assettypestockroomselect', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', supplierFindForm.name, customerFindForm.name
])
    .directive('tipassettypestockroomselect', uidFormComponent);

export default uidFormModule;