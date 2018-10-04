// LINT_TAG 6A171FB57F28ECA5C0CA7B14D9D10CFE1D63BE9E41BDA18986ABEF8998816D66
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