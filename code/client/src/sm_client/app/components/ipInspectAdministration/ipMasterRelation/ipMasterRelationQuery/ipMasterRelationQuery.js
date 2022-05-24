// LINT_TAG AE6D62D725787F79067790BCD28974C0066B9FBA4BF01900AB0A11128DED1011
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMasterRelationQueryComponent from './ipMasterRelationQuery.component';
import ipMasterRelationQueryService from './ipMasterRelationQuery.svc';

let ipMasterRelationQuery = angular.module('ipMasterRelationQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmasterrelation.ipmasterrelationquery', {
                "url":      '/ipmasterrelationquery',
                "template": '<ipmasterrelationquery></ipmasterrelationquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('ipmasterrelationquery', ipMasterRelationQueryComponent)
    .factory('ipMasterRelationQueryService', ipMasterRelationQueryService.factory);

export default ipMasterRelationQuery;