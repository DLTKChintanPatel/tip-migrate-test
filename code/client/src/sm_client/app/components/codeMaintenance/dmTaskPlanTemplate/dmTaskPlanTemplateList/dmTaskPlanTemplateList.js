// LINT_TAG BD0ECDB91EEE5404825377E0C45FD2B87139CA2452EDAB8C4954AEBDAD407EF3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskPlanTemplateListComponent from './dmTaskPlanTemplateList.component';
import dmTaskPlanTemplateListService from './dmTaskPlanTemplateList.svc';

let dmtaskplantemplatelist = angular.module( 'dmtaskplantemplatelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtaskplantemplate.dmtaskplantemplatelist', {
                //"abstract": true,
                "url":      '/dmtaskplantemplatelist',
                "template": '<dmtaskplantemplatelist></dmtaskplantemplatelist>'
            } );
    } )
    .directive( 'dmtaskplantemplatelist', dmTaskPlanTemplateListComponent )
    .factory( 'dmTaskPlanTemplateListService', dmTaskPlanTemplateListService.factory );
export default dmtaskplantemplatelist;