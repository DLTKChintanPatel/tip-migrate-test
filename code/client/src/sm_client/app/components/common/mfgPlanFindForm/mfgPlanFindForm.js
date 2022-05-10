// LINT_TAG 86CFB785231E4C8793D4DDE94D34DE5C943CBC9ECE8CF22468D4997ACAF1958B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import mfgPlanFindFormComponent from './mfgPlanFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

let mfgPlanFindFormModule = angular.module('mfgplanfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipmfgplanfindform', mfgPlanFindFormComponent);

export default mfgPlanFindFormModule;