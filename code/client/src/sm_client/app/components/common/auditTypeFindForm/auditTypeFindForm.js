// LINT_TAG 69FAFD4899DAA6C5DC7182DB7A636D1765096056B830E3A8BAC8C1FCCD96D478
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import auditTypeFindFormComponent from './auditTypeFindForm.component';

let auditTypeFindFormModule = angular.module('audittypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipaudittypefindform', auditTypeFindFormComponent);

export default auditTypeFindFormModule;