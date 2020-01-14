// LINT_TAG C0A7518672D00BBDBA402BA4CBD07A5DE2660A3A86382BAF11B99F88D27FFB67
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