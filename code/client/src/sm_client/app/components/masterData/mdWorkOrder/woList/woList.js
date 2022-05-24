'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woListComponent from './woList.component';
import woListService from './woList.svc';

let woList = angular.module('woList', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.wolist', {
                url: '/wolist',
                template: '<wolist></wolist>'
            });
    })
.directive('wolist', woListComponent)
.factory('woListService', woListService.factory);

export default woList;