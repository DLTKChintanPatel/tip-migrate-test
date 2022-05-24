// LINT_TAG AC5F07D892FCBA22E4F16DC0C03A21B3A7FF306394067FC5DBABCDE5DDBDFD87
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import endUsePartModelLoginIdRelationComponent from './endUsePartModelLoginIdRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import endUsePartModelLoginRelationService from './endUsePartModelLoginIdRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let endUsePartModelLoginIdRelation = angular.module('endusepartmodelloginidrelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'grid', loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.endusepartmodel.endusepartmodelloginidrelation', {
                url: '/endusepartmodelloginidrelation',
                template: '<endusepartmodelloginidrelation></endusepartmodelloginidrelation>'
            });
    })
.directive('endusepartmodelloginidrelation', endUsePartModelLoginIdRelationComponent)
.factory('endUsePartModelLoginIdRelationService', endUsePartModelLoginRelationService.factory);

export default endUsePartModelLoginIdRelation;
