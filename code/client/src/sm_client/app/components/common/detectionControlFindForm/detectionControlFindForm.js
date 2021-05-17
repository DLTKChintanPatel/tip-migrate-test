// LINT_TAG E6E03967E9A023AA1C43AD57D03AD5859E01D7D11AD4890E424A6212A44E6FC0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import detectionControlFindFormComponent from './detectionControlFindForm.component';

let detectionControlFindFormModule = angular.module('binlocationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipbinlocationfindform', detectionControlFindFormComponent);

export default detectionControlFindFormModule;