// LINT_TAG 7176FFE06C81E7A4B04FCA25F84D312BA216D3C344D5BDF0C1905DE90A31B711
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import recordLockFindFormComponent from './recordLockFindForm.component';

let recordLockFindFormModule = angular.module('recordLockFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tiprecordlockfindform', recordLockFindFormComponent);

export default recordLockFindFormModule;