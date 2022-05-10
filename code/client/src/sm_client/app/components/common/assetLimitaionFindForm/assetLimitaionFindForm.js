// LINT_TAG 837EEA651BA1EBC1FBBDA6EFC6F1813EFA7C155681E121BAA5E17D378743D46D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetLimitaionFindFormComponent from './assetLimitaionFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let assetLimitaionFindFormModule = angular.module('assetlimitaionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipassetlimitaionfindform', assetLimitaionFindFormComponent);

export default assetLimitaionFindFormModule;