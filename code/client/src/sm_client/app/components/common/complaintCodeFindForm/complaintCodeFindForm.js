// LINT_TAG 94652CF1004BE8DEC5717AC75DF38AEDDDD77A9B6B627124BC31FF34D5F90AF2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import complaintCodeFindFormComponent from './complaintCodeFindForm.component';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let complaintCodeFindFormModule = angular.module('complaintcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name
])
.directive('tipcomplaintcodefindform', complaintCodeFindFormComponent);

export default complaintCodeFindFormModule;