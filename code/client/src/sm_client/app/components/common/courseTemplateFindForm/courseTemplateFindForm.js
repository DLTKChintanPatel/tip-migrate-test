'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import courseTemplateFindFormComponent from './courseTemplateFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let courseTemplateFindFormModule = angular.module('coursetemplatefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipcoursetemplatefindform', courseTemplateFindFormComponent);

export default courseTemplateFindFormModule;