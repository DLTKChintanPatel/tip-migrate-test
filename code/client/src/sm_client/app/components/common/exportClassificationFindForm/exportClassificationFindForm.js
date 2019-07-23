// LINT_TAG 707887BA964751FE59F0DA9D999F33CE2E842F84F8FC542C01DA1711653F0FE4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import exportClassificationFindFormComponent from './exportClassificationFindForm.component';

let exportClassificationFindFormModule = angular.module('exportclassificationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipexportclassificationfindform', exportClassificationFindFormComponent);

export default exportClassificationFindFormModule;