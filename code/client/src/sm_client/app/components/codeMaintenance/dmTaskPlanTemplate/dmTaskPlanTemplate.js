// LINT_TAG 2FD867FC2F707F85608FD4636950731559E8DDFAFCA9AFC12B5B2E80F6B0973
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskPlanTemplateComponent from './dmTaskPlanTemplate.component.js';
import dmTaskPlanTemplateDomain from './dmTaskPlanTemplate.domain';
import dmTaskPlanTemplateService from './dmTaskPlanTemplate.svc';
import 'angular-ui-sortable';
import dmTaskPlanTemplateQuery from './dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery';
import dmTaskPlanTemplateList from './dmTaskPlanTemplateList/dmTaskPlanTemplateList';
import dmTaskPlanTemplateResult from './dmTaskPlanTemplateResult/dmTaskPlanTemplateResult';



let dmTaskPlanTemplate = angular.module( 'app.dmtaskplantemplate', [
    'ui.router',
    'ui.bootstrap',
    dmTaskPlanTemplateList.name,
    dmTaskPlanTemplateQuery.name,
    dmTaskPlanTemplateResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtaskplantemplate', {
                "abstract": true,
                "url":      '/dmtaskplantemplate',
                "template": '<dmtaskplantemplate></dmtaskplantemplate>'
            } );
    } )
    .directive( 'dmtaskplantemplate', dmTaskPlanTemplateComponent )
    .factory( 'dmtaskplantemplatedomain', dmTaskPlanTemplateDomain.factory )
    .factory( 'dmtaskplantemplateservice', dmTaskPlanTemplateService.factory );
export default dmTaskPlanTemplate;