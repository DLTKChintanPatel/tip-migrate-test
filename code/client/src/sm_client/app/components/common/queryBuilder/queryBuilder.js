// LINT_TAG 9EB9702D5B2DBF432137EF1D97FFEB46DE3A6F9282A1ED72A7CEF425BDFFAF04
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import queryBuilderComponent from './queryBuilder.component';
import partGroupFindForm from "../partGroupFindForm/partGroupFindForm";

let queryBuilderModule = angular.module('querybuilder', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    partGroupFindForm.name
])
    .directive('tipquery', queryBuilderComponent);

export default queryBuilderModule;