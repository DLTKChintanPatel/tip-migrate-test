// LINT_TAG F2D63236E5593D17AD8FC68268EEA550C89D6F14F032FF6B86008317ABEA7F0C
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
