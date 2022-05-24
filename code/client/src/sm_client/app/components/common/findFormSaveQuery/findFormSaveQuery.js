// LINT_TAG 9C6F6B27F68355E1BF02EA583A41B02E7E400EAA521CBBDE413F3D7EB5FE89AA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import findFormSaveQueryComponent from './findFormSaveQuery.component';

let findFormSaveQueryModule = angular.module('findformsavequery', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipfindformsavequery', findFormSaveQueryComponent);

export default findFormSaveQueryModule;