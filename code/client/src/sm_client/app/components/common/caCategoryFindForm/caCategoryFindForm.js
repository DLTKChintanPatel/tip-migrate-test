// LINT_TAG 9EF0A86294DD3FFF3F0C0B00BB78FB23CE9C88123B9EAECC99DD60CBD44C8D99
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
