// LINT_TAG 236AB823E3B73238D01FF5A7DA0FDE213EADF55907EAA5632E67BD11F9EDD06A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import partFamilyFindFormComponent from './partFamilyFindForm.component';

let partFamilyFindFormModule = angular.module('partFamilyfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tippartfamilyfindform', partFamilyFindFormComponent);

export default partFamilyFindFormModule;