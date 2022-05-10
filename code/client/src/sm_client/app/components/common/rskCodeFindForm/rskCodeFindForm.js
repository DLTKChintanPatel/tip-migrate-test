// LINT_TAG 8A83476BC4160F2ABBA7B34DA50B02617B5D10D8D414B4442E9C04C4F3F4FA5A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import rskCodeFindFormComponent from './rskCodeFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

let rskCodeFindFormModule = angular.module('cacodefindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipcacodefindform', rskCodeFindFormComponent);

export default rskCodeFindFormModule;
