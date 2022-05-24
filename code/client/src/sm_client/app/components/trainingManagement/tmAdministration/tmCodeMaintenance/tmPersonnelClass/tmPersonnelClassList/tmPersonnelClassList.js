'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmPersonnelClassListComponent from './tmPersonnelClassList.component';
import tmPersonnelClassListService from './tmPersonnelClassList.svc';

let tmPersonnelClassList = angular.module('tmPersonnelClassList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist', {
                url: '/tmpersonnelclasslist',
                template: '<tmpersonnelclasslist></tmpersonnelclasslist>'
            });
    })
.directive('tmpersonnelclasslist', tmPersonnelClassListComponent)
.factory('tmPersonnelClassListService', tmPersonnelClassListService.factory);

export default tmPersonnelClassList;