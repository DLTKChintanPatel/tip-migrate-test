// LINT_TAG BDC83A9AC417A766D0F1657D065664283BAFF608DCA2F2054A8AE915784927CE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import workOrderStepRelationComponent from './workOrderStepRelation.component';
import workOrderStepRelationService from './workOrderStepRelation.svc';
import operationFindForm from '../../common/operationFindForm/operationFindForm';

let workOrderStepRelation = angular.module('workOrderStepRelation', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    operationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workordersteprelation', {
                "url":      '/workordersteprelation',
                "template": '<workordersteprelation></workordersteprelation>'
            });
    })
    .directive('workordersteprelation', workOrderStepRelationComponent)
    .factory('workOrderStepRelationService', workOrderStepRelationService.factory);

export default workOrderStepRelation;