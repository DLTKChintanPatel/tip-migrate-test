// LINT_TAG CE9E679B696DFA5078D734A030AA413023D529F56A324348F52E8B1280D67822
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