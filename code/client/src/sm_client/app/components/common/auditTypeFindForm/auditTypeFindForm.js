// LINT_TAG 38E4AFF3F636FD333A8D2F6552BDE5AAE7CE9A233B03B015771EBEBE0B2FCB6A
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