// LINT_TAG 9D6293F988F17256DFA9863A8CF562FE4582802074D342738B391F9E26BA569D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import processCodeFindFormComponent from './processCodeFindForm.component';
import messageDialogBox from "../../messageDialogBox/messageDialogBox";

let processCodeFindFormModule = angular.module('processcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', messageDialogBox.name
])
    .directive('tipprocesscodefindform', processCodeFindFormComponent);

export default processCodeFindFormModule;