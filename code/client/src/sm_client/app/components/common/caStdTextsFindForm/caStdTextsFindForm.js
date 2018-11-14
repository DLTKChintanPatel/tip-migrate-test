// LINT_TAG 5A1DF498A759348B837B32E0C1D514D608AB335BE5B83BE39E1E1636C6918374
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
