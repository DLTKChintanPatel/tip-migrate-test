// LINT_TAG 2713006ED719C740FF875CB79918B5D8668609A06830F2D4B1BEDC58040AFE67
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTaskPlanTemplateQueryComponent from './ncTaskPlanTemplateQuery.component';
import ncTaskPlanTemplateQueryService from './ncTaskPlanTemplateQuery.svc';

let nctaskplantemplatequery = angular.module( 'nctaskplantemplatequery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctaskplantemplate.nctaskplantemplatequery', {
                //"abstract": true,
                "url":      '/nctaskplantemplatequery',
                "template": '<nctaskplantemplatequery></nctaskplantemplatequery>'
            } );
    } )
    .directive( 'nctaskplantemplatequery', ncTaskPlanTemplateQueryComponent )
    .factory( 'ncTaskPlanTemplateQueryService', ncTaskPlanTemplateQueryService.factory );
export default nctaskplantemplatequery;