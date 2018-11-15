// LINT_TAG 51F15DE7384DC4CE6CEFE46157EBBE2E4BA7BA37855DE015C5000993D01A25FA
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