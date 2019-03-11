// LINT_TAG F07F445FA3EEFAB09E0DDABDCDD015D77C2C05CD0814FCB719B759DE9AFC297
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import snParamsComponent from './snParams.component.js';
import snParamsDomain from './snParams.domain.js';
import snParamsService from './snParams.svc.js';
import 'angular-ui-sortable';
import snParamsHistList from './snParamsHistList/snParamsHistList.js';
import snParamsValidation from './snParamsValidation/snParamsValidation.js';
import snParamsCodeUsage from './snParamsCodeUsage/snParamsCodeUsage.js';
import snParamsTraceableConfig from './snParamsTraceableConfig/snParamsTraceableConfig.js';
import snParamsOperationRoutes from './snParamsOperationRoutes/snParamsOperationRoutes.js';
import snParamsComments from './snParamsComments/snParamsComments.js';
import snParamsTestInspection from './snParamsTestInspection/snParamsTestInspection.js';

let snParams = angular.module( 'app.snparams', [
    'ui.router',
    'ui.bootstrap',
    snParamsHistList.name,
    snParamsValidation.name,
    snParamsCodeUsage.name,
    snParamsTraceableConfig.name,
    snParamsOperationRoutes.name,
    snParamsComments.name,
    snParamsTestInspection.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.snparams', {
                "abstract": true,
                "url":      '/snparams',
                "template": '<snparams></snparams>'
            } );
    } )
    .directive( 'snparams', snParamsComponent )
    .factory( 'snparamsdomain', snParamsDomain.factory )
    .factory( 'snparamsservice', snParamsService.factory );
export default snParams;
