// LINT_TAG 5C8767AD40852EC74A5BC4D2FD27613138F38DB9CD90CC350EB413F995486B4C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import causeCodeFindFormComponent from './causeCodeFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let causeCodeFindFormModule = angular.module('causecodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipcausecodefindform', causeCodeFindFormComponent);

export default causeCodeFindFormModule;