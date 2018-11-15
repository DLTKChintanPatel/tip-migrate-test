// LINT_TAG 6689C03A763AB84E07C356ACD0E9CFB6AA4C32F1F404291E4CBD150C2D1A24E5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caStdTextsFindFormComponent from './caStdTextsFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaUi/tipqaUi';

let caStdTextsFindFormModule = angular.module('castdtextsfindform', [
    'dx',
    'grid',
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
.directive('tipcastdtextsfindform', caStdTextsFindFormComponent);

export default caStdTextsFindFormModule;
