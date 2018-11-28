// LINT_TAG 98D2F324972F0201CDDC5F9288CA83A78DD7289A0F796A44290FC371172EBD4F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTaskPlanTemplateListComponent from './ncTaskPlanTemplateList.component';
import ncTaskPlanTemplateListService from './ncTaskPlanTemplateList.svc';

let nctaskplantemplatelist = angular.module( 'nctaskplantemplatelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctaskplantemplate.nctaskplantemplatelist', {
                //"abstract": true,
                "url":      '/nctaskplantemplatelist',
                "template": '<nctaskplantemplatelist></nctaskplantemplatelist>'
            } );
    } )
    .directive( 'nctaskplantemplatelist', ncTaskPlanTemplateListComponent )
    .factory( 'ncTaskPlanTemplateListService', ncTaskPlanTemplateListService.factory );
export default nctaskplantemplatelist;