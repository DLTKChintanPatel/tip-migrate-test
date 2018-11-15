// LINT_TAG ED579B4FCB601EC026E284322E5890263A14DB584D1CB9371B42301426781A3A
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
