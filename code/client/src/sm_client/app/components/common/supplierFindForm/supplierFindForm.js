'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import supplierFindFormComponent from './supplierFindForm.component';

let supplierFindFormModule = angular.module('supplierfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipsupplierfindform', supplierFindFormComponent);

export default supplierFindFormModule;