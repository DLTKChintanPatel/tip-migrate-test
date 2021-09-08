// LINT_TAG C8430A3B0CCFCF9FCA6BAF9AB0776038AEAFDEEE80B21EA34E5D4B8A5C2E74BD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import changeManagementFindFormComponent from './changeManagementFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let changeManagementFindFormModule = angular.module('changemanagementfindform', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
    .directive('tipchangemanagementfindform', changeManagementFindFormComponent);

export default changeManagementFindFormModule;