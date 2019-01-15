// LINT_TAG 71645B8C2C6380DA7E4196DA594867BA7DD8467BD07C4B7E4CE2182F79281305
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riMasterRelationListComponent from './riMasterRelationList.component';
import riMasterRelationListService from './riMasterRelationList.svc';

let riMasterRelationList = angular.module('riMasterRelationList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationlist', {
                url: '/rimasterrelationlist',
                template: '<rimasterrelationlist></rimasterrelationlist>',
            });
    })
.directive('rimasterrelationlist', riMasterRelationListComponent)
.factory('riMasterRelationListService', riMasterRelationListService.factory);

export default riMasterRelationList;