// LINT_TAG BEEC7CDB9794CABED15C9050EDC327AE9633C0CE3AFDABA635FD4C51B64EE5BF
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
.directive('tipassetfamilyfindform', assetFamilyFindFormComponent);

export default assetFamilyFindFormModule;