// LINT_TAG 1F4F6EB6F8E64588DEC12F9CDF7C6F3E0CBD06CA7D691711B3A7A330DB690210
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import partFamilyFindFormComponent from './partFamilyFindForm.component';

let partFamilyFindFormModule = angular.module('partFamilyfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name
])
    .directive('tippartfamilyfindform', partFamilyFindFormComponent);

export default partFamilyFindFormModule;