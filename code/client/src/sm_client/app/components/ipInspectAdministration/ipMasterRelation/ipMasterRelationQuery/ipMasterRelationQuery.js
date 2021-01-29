// LINT_TAG 17A9016DDDE33B71259BCF5609507B6196E32FDE604A3DDC2AE660047112A6D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMasterRelationQueryComponent from './ipMasterRelationQuery.component';
import ipMasterRelationQueryService from './ipMasterRelationQuery.svc';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let ipMasterRelationQuery = angular.module('ipMasterRelationQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'grid',
    'partnumberfindform',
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