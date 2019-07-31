// LINT_TAG D6CE908FCC33BA0230CF7AE80295838EA955F038017A2B362C0A727C2AE2EA33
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
