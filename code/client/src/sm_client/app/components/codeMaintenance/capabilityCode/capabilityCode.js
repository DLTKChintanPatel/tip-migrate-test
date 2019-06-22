'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import capabilityCodeComponent from './capabilityCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import capabilityCodeService from './capabilityCode.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let capabilityCode = angular.module('capabilitycode', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.capabilitycode', {
                url: '/capabilitycode',
                template: '<capabilitycode></capabilitycode>'
            });
    })
.directive('capabilitycode', capabilityCodeComponent)
.factory('capabilityCodeService', capabilityCodeService.factory);

export default capabilityCode;
