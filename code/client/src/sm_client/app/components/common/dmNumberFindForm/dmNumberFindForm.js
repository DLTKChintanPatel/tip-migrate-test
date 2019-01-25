// LINT_TAG 16C96BE94F9E4711DD36440F2B4F44FFE0B291D919484E52AC9B095AF9783269
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmNumberFindFormComponent from './dmNumberFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let dmNumberFindFormModule = angular.module('dmNumberFindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmnumberfindform', dmNumberFindFormComponent);

export default dmNumberFindFormModule;