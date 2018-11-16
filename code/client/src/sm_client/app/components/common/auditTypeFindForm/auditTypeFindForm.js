// LINT_TAG C78DF95FFFE414C3F611E8603B7AF99F2F170D6617FA336D45379B9D2A13BF99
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