// LINT_TAG B557A4614C9F7B4D87C3B7AA247CCD6C5CE97C8A5AE26FF891BEF18EF2E37FFE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caStdTextsFindFormComponent from './caStdTextsFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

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
