// LINT_TAG 446F4C75397FE2F18077736AD5E9225DAE655102E5BC1785ED136FE13408D3F4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import poLineComponent from './poLine.component';
import PoLineService from './poLine.svc';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import 'angular-ui-sortable';

let poLine = angular.module('poline', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap',
    'ui.sortable', 'adminuidrawer', 'tipqauicomponent', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.purchasingdetail.poline', {
                "url":      '/poline',
                "template": '<poline></poline>'
            });
    })
    .directive('poline', poLineComponent)
    .factory('poLineService', PoLineService.factory);
export default poLine;