// LINT_TAG 66948B74956CE053353CA15E186B9B5E04821C9D1B6BBD58B4D05E08775EC0CF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caCodeFindFormComponent from './caCodeFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let caCodeFindFormModule = angular.module('cacodefindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipcacodefindform', caCodeFindFormComponent);

export default caCodeFindFormModule;
