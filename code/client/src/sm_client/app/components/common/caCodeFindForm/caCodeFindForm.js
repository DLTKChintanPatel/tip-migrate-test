// LINT_TAG FF040952244566AD109E8BC2E875A8C7E08F5FEF3D5DA1720AFAED2056E7A80B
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
