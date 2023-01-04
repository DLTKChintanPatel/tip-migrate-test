// LINT_TAG 9FD99547CE911A701B11722C92824C186A407893E6DDA2F466E7838A990B1ED1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import recordLockFindFormComponent from './recordLockFindForm.component';

let recordLockFindFormModule = angular.module('recordLockFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tiprecordlockfindform', recordLockFindFormComponent);

export default recordLockFindFormModule;