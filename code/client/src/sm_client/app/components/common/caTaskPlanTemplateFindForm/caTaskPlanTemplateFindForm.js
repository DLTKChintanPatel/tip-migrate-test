// LINT_TAG 30E6DB5F378510948F75DB942258094AA0E778E61ABACFA492C2638254472388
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
