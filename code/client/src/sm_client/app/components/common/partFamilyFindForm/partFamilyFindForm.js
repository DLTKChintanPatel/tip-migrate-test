// LINT_TAG 73405AB34B905090843CFACC3F9BA347EED8E86278EA147FDA032C1A6B21B473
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