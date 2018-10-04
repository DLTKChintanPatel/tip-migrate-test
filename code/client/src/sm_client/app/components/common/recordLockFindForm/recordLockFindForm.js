// LINT_TAG 74728E10E55FEB7B71CAD8BD0EB8F0A02CD23C6B70F5B5C3E28F5C481E9C6702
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