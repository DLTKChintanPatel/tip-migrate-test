// LINT_TAG 7BC6A78B36C71E23AECA42E2D037643D223922F06B977F62726CF3F62DE5E761
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caTaskPlanTemplateFindFormComponent from './caTaskPlanTemplateFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let caTaskPlanTemplateFindFormModule = angular.module('cataskplantemplatefindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipcataskplantemplatefindform', caTaskPlanTemplateFindFormComponent);

export default caTaskPlanTemplateFindFormModule;
