// LINT_TAG 24B7757A9EA7861806ACD1E7D9CD3F4ADB09889434293C4D0977EECD4D46A1FE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTaskPlanTemplateComponent from './ncTaskPlanTemplate.component.js';
import ncTaskPlanTemplateDomain from './ncTaskPlanTemplate.domain';
import ncTaskPlanTemplateService from './ncTaskPlanTemplate.svc';
import 'angular-ui-sortable';
import ncTaskPlanTemplateQuery from './ncTaskPlanTemplateQuery/ncTaskPlanTemplateQuery';
import ncTaskPlanTemplateList from './ncTaskPlanTemplateList/ncTaskPlanTemplateList';
import ncTaskPlanTemplateResult from './ncTaskPlanTemplateResult/ncTaskPlanTemplateResult';



let ncTaskPlanTemplate = angular.module( 'app.nctaskplantemplate', [
    'ui.router',
    'ui.bootstrap',
    ncTaskPlanTemplateList.name,
    ncTaskPlanTemplateQuery.name,
    ncTaskPlanTemplateResult.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctaskplantemplate', {
                "abstract": true,
                "url":      '/nctaskplantemplate',
                "template": '<nctaskplantemplate></nctaskplantemplate>'
            } );
    } )
    .directive( 'nctaskplantemplate', ncTaskPlanTemplateComponent )
    .factory( 'nctaskplantemplatedomain', ncTaskPlanTemplateDomain.factory )
    .factory( 'nctaskplantemplateservice', ncTaskPlanTemplateService.factory );
export default ncTaskPlanTemplate;