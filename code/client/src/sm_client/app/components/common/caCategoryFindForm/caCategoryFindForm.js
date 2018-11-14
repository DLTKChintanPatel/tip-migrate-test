// LINT_TAG DF9469E38FC424AA41D39FE7583A301D3D6F393EB772A7B530463265411D9A6C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
