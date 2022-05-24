'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import qualitativeComponent from './qualitative.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import qualitativeService from './qualitative.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let qualitative = angular.module('qualitative', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.qualitative', {
                url: '/qualitative',
                template: '<qualitative></qualitative>'
            });
    })
.directive('qualitative', qualitativeComponent)
.factory('qualitativeService', qualitativeService.factory);

export default qualitative;
