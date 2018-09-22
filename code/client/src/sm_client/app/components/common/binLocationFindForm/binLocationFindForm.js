// LINT_TAG F00DF30988C732AEDF30095EC10088A39CF52DB1D7EF36D6F3FE5C6E34B3F865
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