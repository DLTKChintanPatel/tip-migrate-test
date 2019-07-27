// LINT_TAG 42B73AE8633449961FF081C64C6A4EC641E20CE12447A92403583CAE4606B072
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import partFamilyFindFormComponent from './partFamilyFindForm.component';

let partFamilyFindFormModule = angular.module('partFamilyfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name
])
    .directive('tippartfamilyfindform', partFamilyFindFormComponent);

export default partFamilyFindFormModule;