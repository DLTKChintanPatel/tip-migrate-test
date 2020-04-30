// LINT_TAG 91ECD2DFAB43E8F587CD9865EF492D8F089B65DDFB772BBDE8FB953B3AFFF7C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import caCategoryFindFormComponent from './caCategoryFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let caCategoryFindFormModule = angular.module('cacategoryfindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipcacategoryfindform', caCategoryFindFormComponent);

export default caCategoryFindFormModule;
