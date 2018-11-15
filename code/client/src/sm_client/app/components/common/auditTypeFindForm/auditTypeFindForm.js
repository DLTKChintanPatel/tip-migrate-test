// LINT_TAG 4D756F6E08418AC8A1287250CDA8C4AA2D2221B03FE84C19527B83A4063C06F7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import auditTypeFindFormComponent from './auditTypeFindForm.component';

let auditTypeFindFormModule = angular.module('audittypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipaudittypefindform', auditTypeFindFormComponent);

export default auditTypeFindFormModule;