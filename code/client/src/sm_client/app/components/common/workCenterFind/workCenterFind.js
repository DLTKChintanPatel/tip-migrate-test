'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import workCenterFindComponent from './workCenterFind.component';
// import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../common/tipqaui/tipqaUi';

let workCenterFindModule = angular.module('workcenterfind', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipworkcenterfind', workCenterFindComponent);

export default workCenterFindModule;
