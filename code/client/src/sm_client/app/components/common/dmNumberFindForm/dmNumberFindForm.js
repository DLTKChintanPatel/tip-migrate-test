// LINT_TAG AED48E7A8C7CB94257C57A55F2A6B213E73B989B8D0372B4A8C28ED978B55A85
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmNumberFindFormComponent from './dmNumberFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let dmNumberFindFormModule = angular.module('dmNumberFindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdmnumberfindform', dmNumberFindFormComponent);

export default dmNumberFindFormModule;