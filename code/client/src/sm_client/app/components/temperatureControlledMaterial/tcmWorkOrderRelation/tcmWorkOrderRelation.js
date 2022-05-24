'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
import tcmWorkOrderRelationComponent from './tcmWorkOrderRelation.component';
import tcmWorkOrderRelationDomain from './tcmWorkOrderRelation.domain';
import tcmWorkOrderRelationList from './tcmWorkOrderRelationList/tcmWorkOrderRelationList';
import workOrderFindModule from '../../common/workOrderFindForm/workOrderFindForm';

let tcmWorkOrderRelation = angular.module('tcmWorkOrderRelation', [
    'ui.router',
    'ui.bootstrap',
    tcmWorkOrderRelationList.name,
    messageDialogBox.name,
    workOrderFindModule.name
])
.config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.tcmworkorderrelation', {
            url: '/tcmworkorderrelation',
            abstract: false,
            template: '<tcmworkorderrelation> </tcmworkorderrelation>'
        })
})
.directive('tcmworkorderrelation', tcmWorkOrderRelationComponent)
.factory('tcmWorkOrderRelationDomain', tcmWorkOrderRelationDomain.factory)
export default tcmWorkOrderRelation;