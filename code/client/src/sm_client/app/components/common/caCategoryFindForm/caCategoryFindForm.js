// LINT_TAG 7ABDFF68BC5F3B09BB6A6FA5DDB629CABADE78BD4CC99F44B2F508BABF231827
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
