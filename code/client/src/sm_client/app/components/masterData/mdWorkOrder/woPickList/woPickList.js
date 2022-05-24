'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woPickListComponent from './woPickList.component';
import woPickListService from './woPickList.svc';

let woPickList = angular.module('woPickList', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.wopicklist', {
                url: '/wopicklist',
                template: '<wopicklist></wopicklist>'
            });
    })
.directive('wopicklist', woPickListComponent)
.factory('woPickListService', woPickListService.factory);

export default woPickList;