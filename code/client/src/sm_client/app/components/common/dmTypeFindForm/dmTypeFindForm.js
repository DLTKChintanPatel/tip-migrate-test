'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmTypeFindFormComponent from './dmTypeFindForm.component';

let dmTypeFindFormModule = angular.module('departmentfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdepartmentfindform', dmTypeFindFormComponent);

export default dmTypeFindFormModule;