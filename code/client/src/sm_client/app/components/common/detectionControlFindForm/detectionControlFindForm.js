// LINT_TAG CDAFD60218D93DD2BCB6EE2DAB15AC446C6510022F4C63C2D0CD6911646B1BC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import detectionControlFindFormComponent from './detectionControlFindForm.component';

let detectionControlFindFormModule = angular.module('detectioncontrolfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipdetectioncontrolfindform', detectionControlFindFormComponent);

export default detectionControlFindFormModule;