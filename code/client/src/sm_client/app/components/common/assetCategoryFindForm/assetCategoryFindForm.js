// LINT_TAG 91ECD2DFAB43E8F587CD9865EF492D8F089B65DDFB772BBDE8FB953B3AFFF7C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetCategoryFindFormComponent from './assetCategoryFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

let assetCategoryFindFormModule = angular.module('assetcategoryfindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipassetcategoryfindform', assetCategoryFindFormComponent);

export default assetCategoryFindFormModule;
