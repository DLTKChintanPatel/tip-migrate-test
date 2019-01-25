// LINT_TAG 3A6F435DBC48EC6E4E94EEFA7566E6CC254C430C403D624510A82D8FC04DEDF4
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

let assetFamilyFindFormModule = angular.module('workcenterfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipworkcenterfindform', assetFamilyFindFormComponent);

export default assetFamilyFindFormModule;