// LINT_TAG FED2D5DA49E33E1A5E23985CE281C2954F109B459AA27997C7D84C1EE3AA6997
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import sourceCodeFindFormComponent from './sourceCodeFindForm.component';

let sourceCodeFindFormModule = angular.module('sourceCodeFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsourcecodefindform', sourceCodeFindFormComponent);

export default sourceCodeFindFormModule;