// LINT_TAG 695E619CFA994822EC2AB15D6D2A7B075CF71EA40438B5BF1A83D9618BA6AB8E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import assetFamilyFindFormComponent from './assetFamilyFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let assetFamilyFindFormModule = angular.module('assetfamilyfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipassetfamilyfindform', assetFamilyFindFormComponent);

export default assetFamilyFindFormModule;