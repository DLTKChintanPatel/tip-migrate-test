// LINT_TAG 5C0E49E10A8F0050348810BE684850A14D9E9DC73D1B626D3A2EB2F42238DBDC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmTypeFindFormComponent from './dmTypeFindForm.component';

let dmTypeFindFormModule = angular.module('dmtypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmtypefindform', dmTypeFindFormComponent);

export default dmTypeFindFormModule;