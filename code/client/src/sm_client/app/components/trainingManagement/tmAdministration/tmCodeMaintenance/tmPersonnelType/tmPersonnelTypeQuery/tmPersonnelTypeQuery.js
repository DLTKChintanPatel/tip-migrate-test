// LINT_TAG B0F1B745A378F261D1831F7901B7AF984A35590FF35157E0EA89877225AF3C7B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmPersonnelTypeQueryComponent from './tmPersonnelTypeQuery.component';
import tmPersonnelTypeQueryService from './tmPersonnelTypeQuery.svc';

let tmPersonnelTypeQuery = angular.module('tmPersonnelTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmpersonneltype.tmpersonneltypequery', {
                url: '/tmpersonneltypequery',
                template: '<tmpersonneltypequery></tmpersonneltypequery>'
            });
    })
.directive('tmpersonneltypequery', tmPersonnelTypeQueryComponent)
.factory('tmPersonnelTypeQueryService', tmPersonnelTypeQueryService.factory);

export default tmPersonnelTypeQuery;