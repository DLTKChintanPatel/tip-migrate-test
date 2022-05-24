// LINT_TAG CBFFA1BEEA31AA55DA203AE8326CC42115CB48B8CB9A6DB181FB95FA7B2BE32C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipMasterRelationComponent from './ipMasterRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import ipMasterRelationService from './ipMasterRelation.svc';
import ipMasterRelationQuery from './ipMasterRelationQuery/ipMasterRelationQuery';
import ipMasterRelationList from './ipMasterRelationList/ipMasterRelationList';
import ipMasterRelationSampling from './ipMasterRelationSampling/ipMasterRelationSampling';
import ipMasterRelationDomain from './ipMasterRelation.domain';

import 'angular-ui-sortable';

let ipMasterRelation = angular.module('app.ipmasterrelation', [
    'ui.router',
    'ui.bootstrap',
    ipMasterRelationQuery.name,
    ipMasterRelationList.name,
    ipMasterRelationSampling.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmasterrelation', {
                "abstract": true,
                "url":      '/ipmasterrelation',
                "template": '<ipmasterrelation></ipmasterrelation>'
            });
    })
    .directive('ipmasterrelation', ipMasterRelationComponent)
    .factory('ipmasterrelationdomain', ipMasterRelationDomain.factory)
    .factory('ipmasterrelationservice', ipMasterRelationService.factory);
export default ipMasterRelation;