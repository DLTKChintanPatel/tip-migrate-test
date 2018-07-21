'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import qualitativeIndicatorComponent from './qualitativeIndicator.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import qualitativeIndicatorService from './qualitativeIndicator.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let qualitativeIndicator = angular.module('qualitativeindicator', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.qualitativeindicator', {
                url: '/qualitativeindicator',
                template: '<qualitativeindicator></qualitativeindicator>'
            });
    })
.directive('qualitativeindicator', qualitativeIndicatorComponent)
.factory('qualitativeIndicatorService', qualitativeIndicatorService.factory);

export default qualitativeIndicator;
