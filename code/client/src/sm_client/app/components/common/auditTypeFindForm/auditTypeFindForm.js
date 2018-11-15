// LINT_TAG B67AE3ED27F765AFA061DE5BAC272F0F317F7596E79146793967479BC2DE86BE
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