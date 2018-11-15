// LINT_TAG 60DCCF2564E4867C63E66FD64E2AB24DFF501716C28CAE2111BF767C92BA2561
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
