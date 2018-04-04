'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeComponent from './operationCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import operationCodeService from './operationCode.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let operationCode = angular.module('operationcode', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.operationcode', {
                url: '/operationcode',
                // abstract: true,
                template: '<operationcode></operationcode>'
            });
    })
.directive('operationcode', operationCodeComponent)
.factory('operationCodeService', operationCodeService.factory);

export default operationCode;
