// LINT_TAG F814053A003172D4B77FCF7AED08CDABB1B77C159DCB344BA563BFCD9869E58B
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