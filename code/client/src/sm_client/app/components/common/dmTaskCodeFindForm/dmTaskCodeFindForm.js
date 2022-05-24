// LINT_TAG 7DB7A426CF867FB0641C447E4A00BE9DE087B152EEACF2DF45BC88A370D9EAFA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import dmTaskCodeFindFormComponent from './dmTaskCodeFindForm.component';

let dmTaskCodeFindFormModule = angular.module('dmtaskcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmtaskcodefindform', dmTaskCodeFindFormComponent);


export default dmTaskCodeFindFormModule;