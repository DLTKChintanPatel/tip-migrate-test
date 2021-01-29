// LINT_TAG 26F91D1BECE91C25769314B457AA945FF8312EC60DCFE93711769FB17E28ABB4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipMasterRelationComponent from './ipMasterRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import ipMasterRelationService from './ipMasterRelation.svc';
import ipMasterRelationQuery from './ipMasterRelationQuery/ipMasterRelationQuery';
import ipMasterRelationList from './ipMasterRelationList/ipMasterRelationList';
import ipMasterRelationSampling from './ipMasterRelationSampling/ipMasterRelationSampling';
import ipMasterRelationDomain from './ipMasterRelation.domain';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm'


import 'angular-ui-sortable';

let ipMasterRelation = angular.module('app.ipmasterrelation', [
    'ui.router',
    'ui.bootstrap',
    ipMasterRelationQuery.name,
    ipMasterRelationList.name,
    ipMasterRelationSampling.name,
    'partnumberfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmasterrelation', {
                abstract: true,
                url: '/ipmasterrelation',
                template: '<ipmasterrelation></ipmasterrelation>'
            });
    })
.directive('ipmasterrelation', ipMasterRelationComponent)
.factory('ipmasterrelationdomain', ipMasterRelationDomain.factory)
.factory('ipmasterrelationservice', ipMasterRelationService.factory);
export default ipMasterRelation;