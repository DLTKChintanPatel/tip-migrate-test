// LINT_TAG 415591CADCD5D02F02C2DA80364B1D3574DE9CFC1E40DDE98C04BEED393D640A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caTaskPlanTemplateQueryComponent from './caTaskPlanTemplateQuery.component';
import caTaskPlanTemplateQueryService from './caTaskPlanTemplateQuery.svc';

let cataskplantemplatequery = angular.module( 'cataskplantemplatequery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cataskplantemplate.cataskplantemplatequery', {
                //"abstract": true,
                "url":      '/cataskplantemplatequery',
                "template": '<cataskplantemplatequery></cataskplantemplatequery>'
            } );
    } )
    .directive( 'cataskplantemplatequery', caTaskPlanTemplateQueryComponent )
    .factory( 'caTaskPlanTemplateQueryService', caTaskPlanTemplateQueryService.factory );
export default cataskplantemplatequery;
