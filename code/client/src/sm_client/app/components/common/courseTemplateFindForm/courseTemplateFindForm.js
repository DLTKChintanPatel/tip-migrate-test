// LINT_TAG 81B7933067AF4E097AE89900BBC80B75DC50F9F8F46132578C561FBA24D24738
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import courseTemplateFindFormComponent from './courseTemplateFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

let courseTemplateFindFormModule = angular.module('coursetemplatefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipcoursetemplatefindform', courseTemplateFindFormComponent);

export default courseTemplateFindFormModule;