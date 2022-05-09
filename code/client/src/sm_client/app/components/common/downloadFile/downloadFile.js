// LINT_TAG 8F20B66BF1F272E7D784257A826914ADBEA3A3CBDD1D46A2D4CAD773EB5459DD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import downloadFileComponent from './downloadFile.component';

let downloadFileModule = angular.module('downloadfile', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipdownloadfile', downloadFileComponent);

export default downloadFileModule;