// LINT_TAG BE82EC26F88CA78884C335D8368C3B36DD7CEF3B3361801A4C351142FFC6DA7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import dmTypeFindFormComponent from './dmTypeFindForm.component';

let dmTypeFindFormModule = angular.module('dmtypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmtypefindform', dmTypeFindFormComponent);

export default dmTypeFindFormModule;