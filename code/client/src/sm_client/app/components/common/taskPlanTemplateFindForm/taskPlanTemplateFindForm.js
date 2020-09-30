// LINT_TAG 49D9F856318020383455F40F038464FB4176E58AB507EACAB625C3C6D14911B9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import taskPlanTemplateFindFormComponent from './taskPlanTemplateFindForm.component';

let taskPlanTemplateFindFormModule = angular.module('taskplantemplatefindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
    .directive('tiptaskplantemplatefindform', taskPlanTemplateFindFormComponent);

export default taskPlanTemplateFindFormModule;
