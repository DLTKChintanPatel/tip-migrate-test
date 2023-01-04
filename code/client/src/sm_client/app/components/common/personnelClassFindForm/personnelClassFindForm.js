// LINT_TAG 68565F2860257ECD0B352A4D7C6DD53A09EA084CCC43148AB30B6B29056E30F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import personnelClassFindFormComponent from './personnelClassFindForm.component';

let personnelClassFindFormModule = angular.module('personnelClassFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tippersonnelclassfindform', personnelClassFindFormComponent);

export default personnelClassFindFormModule;