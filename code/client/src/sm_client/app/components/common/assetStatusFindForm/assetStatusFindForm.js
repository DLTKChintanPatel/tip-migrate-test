// LINT_TAG 6805308D8574C4124AE468611947C8964191421722072515DF2D52B242F30604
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
