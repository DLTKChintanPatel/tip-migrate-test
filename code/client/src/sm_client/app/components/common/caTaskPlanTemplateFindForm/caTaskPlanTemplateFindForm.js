// LINT_TAG 6D76E3191BC26772E196059075216BE669A89C263FEE812998CA1D87C5B933B0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caTaskPlanTemplateFindFormComponent from './caTaskPlanTemplateFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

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
