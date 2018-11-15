// LINT_TAG 55C5AB2D6B9C5F609F4BF0D3EDA1C10BB43C282DAD5AEA426BC2E0185A7159C8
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