'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riMasterRelationSkipLotComponent from './riMasterRelationSkipLot.component';
import riMasterRelationSkipLotService from './riMasterRelationSkipLot.svc';

let riMasterRelationSkipLot = angular.module('riMasterRelationSkipLot', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationskiplot', {
                url: '/rimasterrelationskiplot',
                template: '<rimasterrelationskiplot></rimasterrelationskiplot>',
            });
    })
.directive('rimasterrelationskiplot', riMasterRelationSkipLotComponent)
.factory('riMasterRelationSkipLotService', riMasterRelationSkipLotService.factory);

export default riMasterRelationSkipLot;