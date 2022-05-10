// LINT_TAG 95F4F8FBBABA5D5D4D71C3EAF7F28247C9B4D3FB2D9AC2BF2411E146FEED82C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetFamilyFindFormComponent from './assetFamilyFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let assetFamilyFindFormModule = angular.module('assetfamilyfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipassetfamilyfindform', assetFamilyFindFormComponent);

export default assetFamilyFindFormModule;