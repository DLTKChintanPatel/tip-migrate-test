'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskPlanTemplateQueryComponent from './dmTaskPlanTemplateQuery.component';
import dmTaskPlanTemplateQueryService from './dmTaskPlanTemplateQuery.svc';

let dmtaskplantemplatequery = angular.module( 'dmtaskplantemplatequery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtaskplantemplate.dmtaskplantemplatequery', {
                //"abstract": true,
                "url":      '/dmtaskplantemplatequery',
                "template": '<dmtaskplantemplatequery></dmtaskplantemplatequery>'
            } );
    } )
    .directive( 'dmtaskplantemplatequery', dmTaskPlanTemplateQueryComponent )
    .factory( 'dmTaskPlanTemplateQueryService', dmTaskPlanTemplateQueryService.factory );
export default dmtaskplantemplatequery;