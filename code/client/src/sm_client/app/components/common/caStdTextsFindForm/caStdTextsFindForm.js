// LINT_TAG 3F81EC6422C671EEFB3CD38D6755A90E294ABFA702315F901B3687E7F5248C19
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
