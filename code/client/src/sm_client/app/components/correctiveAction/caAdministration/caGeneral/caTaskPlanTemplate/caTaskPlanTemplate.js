// LINT_TAG D8D6B902D3A6BEDFF0A3FDA22118985B3B074CB4A0725AD44A36FD130E608A51
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caTaskPlanTemplateComponent from './caTaskPlanTemplate.component.js';
import caTaskPlanTemplateDomain from './caTaskPlanTemplate.domain.js';
import caTaskPlanTemplateService from './caTaskPlanTemplate.svc.js';
import 'angular-ui-sortable';
import caTaskPlanTemplateQuery from './caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.js';
import caTaskPlanTemplateList from './caTaskPlanTemplateList/caTaskPlanTemplateList.js';
import caTaskPlanTemplateResult from './caTaskPlanTemplateResult/caTaskPlanTemplateResult.js';



let caTaskPlanTemplate = angular.module( 'app.cataskplantemplate', [
    'ui.router',
    'ui.bootstrap',
    caTaskPlanTemplateList.name,
    caTaskPlanTemplateQuery.name,
    caTaskPlanTemplateResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cataskplantemplate', {
                "abstract": true,
                "url":      '/cataskplantemplate',
                "template": '<cataskplantemplate></cataskplantemplate>'
            } );
    } )
    .directive( 'cataskplantemplate', caTaskPlanTemplateComponent )
    .factory( 'cataskplantemplatedomain', caTaskPlanTemplateDomain.factory )
    .factory( 'cataskplantemplateservice', caTaskPlanTemplateService.factory );
export default caTaskPlanTemplate;
