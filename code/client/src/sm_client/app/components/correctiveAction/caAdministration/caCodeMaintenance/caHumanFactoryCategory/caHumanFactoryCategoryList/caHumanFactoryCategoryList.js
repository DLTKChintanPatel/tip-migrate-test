// LINT_TAG 822B87C21A0E5D6C4CCD9DC178FC9D7D15BCB18ADC9E30F682BD6C6C25824E53
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../grid/grid';
import caHumanFactoryCategoryListComponent from './caHumanFactoryCategoryList.component';
import caHumanFactoryCategoryListService from './caHumanFactoryCategoryList.svc';

let caHumanFactoryCategoryList = angular.module('caHumanFactoryCategoryList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cahumanfactorycategory.cahumanfactorycategorylist', {
                url: '/cahumanfactorycategorylist',
                template: '<cahumanfactorycategorylist></cahumanfactorycategorylist>'
            });
    })
.directive('cahumanfactorycategorylist', caHumanFactoryCategoryListComponent)
.factory('caHumanFactoryCategoryListService', caHumanFactoryCategoryListService.factory);

export default caHumanFactoryCategoryList;