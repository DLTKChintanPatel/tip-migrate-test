// LINT_TAG EBC7FE2555C421EAC2C4880569D65B655C7D29437225C8C0F1D53020633DF332
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import queryBuilderComponent from './queryBuilder.component';

let queryBuilderModule = angular.module('querybuilder', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipquery', queryBuilderComponent);

export default queryBuilderModule;