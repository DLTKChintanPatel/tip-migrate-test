'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import workCenterFindComponent from './workCenterFind.component';
// import TipAdminUIDrawer from '../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../common/tipqaUi/tipqaUi';

let workCenterFindModule = angular.module('workcenterfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipworkcenterfindform', workCenterFindComponent);

export default workCenterFindModule;
