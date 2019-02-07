// LINT_TAG FD072A28534E3E194C6198AE66A11B8790C19B26EFF0E582D44FC532067E625A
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
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', Grid.name
])
.directive('tipdmnumberfindform', dmNumberFindFormComponent);

export default dmNumberFindFormModule;