// LINT_TAG 68565F2860257ECD0B352A4D7C6DD53A09EA084CCC43148AB30B6B29056E30F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import personnelTypeFindFormComponent from './personnelTypeFindForm.component';

let personnelTypeFindFormModule = angular.module('personnelTypeFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tippersonneltypefindform', personnelTypeFindFormComponent);

export default personnelTypeFindFormModule;