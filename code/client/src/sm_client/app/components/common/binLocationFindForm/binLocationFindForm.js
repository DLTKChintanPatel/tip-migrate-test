// LINT_TAG 396FFB5E58D7DF279B4208502E1E44762B6BD1A449A643D917F38C9CAD7479ED
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import binLocationFindFormComponent from './binLocationFindForm.component';

let binLocationFindFormModule = angular.module('binlocationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipbinlocationfindform', binLocationFindFormComponent);

export default binLocationFindFormModule;