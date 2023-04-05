'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetCriticalityFindFormComponent from './assetCriticalityFindForm.component';

let assetCriticalityFindFormModule = angular.module('tipassetcriticalityfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipassetcriticalityfindform', assetCriticalityFindFormComponent);

export default assetCriticalityFindFormModule;