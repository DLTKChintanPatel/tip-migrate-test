// LINT_TAG 2E3AF0AC201FDE21070C0E605A8A49FE5BA880FDC3FFC3B87A358F9130FE0CEF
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