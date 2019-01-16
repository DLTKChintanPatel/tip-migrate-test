// LINT_TAG 51720E87F8A691ECF53270DFD046721AA264F6E5A903CDF5246FF76532A26E14
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import complaintCodeFindFormComponent from './complaintCodeFindForm.component';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let complaintCodeFindFormModule = angular.module('complaintcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name
])
.directive('tipcomplaintcodefindform', complaintCodeFindFormComponent);

export default complaintCodeFindFormModule;