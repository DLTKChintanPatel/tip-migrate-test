// LINT_TAG 7252CF975B2A5E3FD3B2321BCD42CBC8E587A11F10A4E572C1172D881E194061
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupTaskPlanTemplateComponent from './ncTypeSetupTaskPlanTemplate.component';
import ncTypeSetupTaskPlanTemplateService from './ncTypeSetupTaskPlanTemplate.svc';

let nctypesetuptaskplantemplate = angular.module( 'nctypesetuptaskplantemplate', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetuptaskplantemplate', {
                //"abstract": true,
                "url":      '/taskplantemplate',
                "template": '<nctypesetuptaskplantemplate></nctypesetuptaskplantemplate>'
            } );
    } )
    .directive( 'nctypesetuptaskplantemplate', ncTypeSetupTaskPlanTemplateComponent )
    .factory( 'ncTypeSetupTaskPlanTemplateService', ncTypeSetupTaskPlanTemplateService.factory );
export default nctypesetuptaskplantemplate;