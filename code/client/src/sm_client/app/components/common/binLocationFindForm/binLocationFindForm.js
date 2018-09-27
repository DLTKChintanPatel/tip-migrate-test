// LINT_TAG A1F0C007B25AD8CB7D2B42E826D4C8191AFCCF533439BC8F814BC57375DDD44B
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