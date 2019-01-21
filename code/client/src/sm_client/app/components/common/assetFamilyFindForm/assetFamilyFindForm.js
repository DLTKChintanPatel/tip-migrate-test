// LINT_TAG 737E2600041C593615F5C46961E8706838302D0251AA285A584044A4B6B5F08E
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