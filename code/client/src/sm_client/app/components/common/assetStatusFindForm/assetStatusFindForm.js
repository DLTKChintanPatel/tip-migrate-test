// LINT_TAG 1AA7BE7DE2B7913C555EB8D9455AB274DFD55327497C51AE35082788B359B7F2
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
