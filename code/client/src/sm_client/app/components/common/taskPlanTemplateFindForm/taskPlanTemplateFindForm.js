// LINT_TAG EBE8DE1290A3986CADE57265D0A5319E958187B33F9C7049F19751B6E7FFF5F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
