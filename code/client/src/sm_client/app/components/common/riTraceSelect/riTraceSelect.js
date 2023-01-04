// LINT_TAG 90B7F8A6A06E5BB520D352AEEBCD044ECA835B6AF5AD72ED9C4AD5988708C8F1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import riTraceSelectComponent from './riTraceSelect.component';

let riTraceSelectModule = angular.module('ritraceselect', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
])
    .directive('tipritraceselect', riTraceSelectComponent);

export default riTraceSelectModule;
