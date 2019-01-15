// LINT_TAG 33AEA5F41830D52372763008FDAA200BAB0A61BF15EFC4F3A310EA4308016EC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import keywordFindFormComponent from './keywordFindForm.component';

let keywordFindFormModule = angular.module('keywordFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipkeywordFindForm', keywordFindFormComponent);

export default keywordFindFormModule;