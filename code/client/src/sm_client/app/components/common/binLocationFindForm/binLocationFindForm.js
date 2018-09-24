// LINT_TAG 3998ED3975DE5D6930BC3D3A196C759CD4548874DD1643BF9925F058B2CF44C6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import binLocationFindFormComponent from './binLocationFindForm.component';

let binLocationFindFormModule = angular.module('binlocationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipbinlocationfindform', binLocationFindFormComponent);

export default binLocationFindFormModule;