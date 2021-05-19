// LINT_TAG 8D9DC61807976784E00BBA360FD2761E63311DF8217C61E6D1D9593085CC4D9B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import failureModeFindFormComponent from './failureModeFindForm.component';

let failureModeFindFormModule = angular.module('binlocationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipbinlocationfindform', failureModeFindFormComponent);

export default failureModeFindFormModule;