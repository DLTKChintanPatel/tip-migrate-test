// LINT_TAG B939F02B9D3F7643FBE9269087A4C08F889D03BA2C21393012B7C5BB1B2A07E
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