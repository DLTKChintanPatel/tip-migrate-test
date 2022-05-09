// LINT_TAG 4BB749A0D26B8A567EC5086562E9593A276207C0BB7C735E3F82AC7AD8CD06F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import keywordFindFormComponent from './keywordFindForm.component';

let keywordFindFormModule = angular.module('keywordfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipkeywordfindform', keywordFindFormComponent);

export default keywordFindFormModule;