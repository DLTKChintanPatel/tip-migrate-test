// LINT_TAG 4C7CF340CB89AAD34731F2CA9E8104C89B597CADBC1120D0908F93A498B4F4C6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetStatusFindFormComponent from './assetStatusFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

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
