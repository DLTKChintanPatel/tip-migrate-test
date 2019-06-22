// LINT_TAG 1AAA306B5D34B4FCE9D426E36C12DBC71DFD60F7A3384588DF8BDB88D35F9695
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caTaskPlanTemplateListComponent from './caTaskPlanTemplateList.component';
import caTaskPlanTemplateListService from './caTaskPlanTemplateList.svc';

let cataskplantemplatelist = angular.module( 'cataskplantemplatelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cataskplantemplate.cataskplantemplatelist', {
                //"abstract": true,
                "url":      '/cataskplantemplatelist',
                "template": '<cataskplantemplatelist></cataskplantemplatelist>'
            } );
    } )
    .directive( 'cataskplantemplatelist', caTaskPlanTemplateListComponent )
    .factory( 'caTaskPlanTemplateListService', caTaskPlanTemplateListService.factory );
export default cataskplantemplatelist;
