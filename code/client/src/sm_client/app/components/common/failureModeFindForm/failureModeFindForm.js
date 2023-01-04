// LINT_TAG 1C1A5B211E1FD33DD9469C04B177B6C9E1D657825EEE5E864958D3810962A682
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import failureModeFindFormComponent from './failureModeFindForm.component';

let failureModeFindFormModule = angular.module('failuremodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipfailuremodefindform', failureModeFindFormComponent);

export default failureModeFindFormModule;