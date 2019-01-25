// LINT_TAG 2BE66966D8C1EBEE75D76B8A1478C12FB0016CF8290A91939B48D41B7F18F043
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import assetLimitaionFindFormComponent from './assetLimitaionFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let assetLimitaionFindFormModule = angular.module('assetlimitaionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipassetlimitaionfindform', assetLimitaionFindFormComponent);

export default assetLimitaionFindFormModule;