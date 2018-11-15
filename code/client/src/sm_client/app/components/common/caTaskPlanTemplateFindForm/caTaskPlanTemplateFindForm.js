// LINT_TAG 1DDFD5F3B82D1B1C9F50E7EA826A43CDB55AB0FF69FC4344E5D4E26F5373D8E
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
