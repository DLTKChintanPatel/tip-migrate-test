// LINT_TAG D34FED42366FB0AB826434F1780964D4FCF4C424D8248F7B0EAC453288229117
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import causeCodeFindFormComponent from './causeCodeFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let causeCodeFindFormModule = angular.module('causecodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipcausecodefindform', causeCodeFindFormComponent);

export default causeCodeFindFormModule;