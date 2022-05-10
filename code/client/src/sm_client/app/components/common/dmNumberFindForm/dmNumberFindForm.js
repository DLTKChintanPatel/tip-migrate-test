// LINT_TAG 2455FA24C6C6DFD99C49EFC735707BA6A5C1304C63BB7D46A4D805EA1A6754CF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import dmNumberFindFormComponent from './dmNumberFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let dmNumberFindFormModule = angular.module('dmNumberFindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', Grid.name
])
.directive('tipdmnumberfindform', dmNumberFindFormComponent);

export default dmNumberFindFormModule;