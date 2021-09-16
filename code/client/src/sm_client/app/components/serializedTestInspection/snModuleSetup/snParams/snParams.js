// LINT_TAG FD2F03F4542AEAF431F509FCE88A678C45F900D47CF825246EE8184FA79D1355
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
import snParamsDeviceAppr from './snParamsDeviceAppr/snParamsDeviceAppr.js';
import snParamsUiConfig from './snParamsUiConfig/uiConfig';

let snParams = angular.module( 'app.snparams', [
    'ui.router',
    'ui.bootstrap',
    snParamsHistList.name,
    snParamsValidation.name,
    snParamsCodeUsage.name,
    snParamsTraceableConfig.name,
    snParamsOperationRoutes.name,
    snParamsComments.name,
    snParamsTestInspection.name,
    snParamsDeviceAppr.name,
    snParamsUiConfig.name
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
