// LINT_TAG 2FD19751B679505284741C2883A785CFD46BF29A4571FE32CBDF0202D6BA9072
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import mfgPlanFindFormComponent from './mfgPlanFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let mfgPlanFindFormModule = angular.module('mfgplanfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipmfgplanfindform', mfgPlanFindFormComponent);

export default mfgPlanFindFormModule;