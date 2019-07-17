// LINT_TAG 11453133589B0616FE01D0466AC3248A79F8DE27FEFB5CC96444679350EE676F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import assetStatusFindFormComponent from './assetStatusFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let assetStatusFindFormModule = angular.module('assetstatusfindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
    .directive('tipassetstatusfindform', assetStatusFindFormComponent);

export default assetStatusFindFormModule;
