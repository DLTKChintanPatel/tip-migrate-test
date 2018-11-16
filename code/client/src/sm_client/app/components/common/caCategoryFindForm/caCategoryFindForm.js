// LINT_TAG F53F45044FD560FCCAB5DFF5121BF45DC93C1B5D21581718D5E11435B881447E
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
