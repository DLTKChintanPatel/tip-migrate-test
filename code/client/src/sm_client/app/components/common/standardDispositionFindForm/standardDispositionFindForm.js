// LINT_TAG CD04B925C7BB86AC724A35773CC24D43530045D72E9A656033D6EF8C960015E8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import standardDispositionFindFormComponent from './standardDispositionFindForm.component';

let standardDispositionFindFormModule = angular.module('standarddispositionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipstandarddispositionfindform', standardDispositionFindFormComponent);

export default standardDispositionFindFormModule;