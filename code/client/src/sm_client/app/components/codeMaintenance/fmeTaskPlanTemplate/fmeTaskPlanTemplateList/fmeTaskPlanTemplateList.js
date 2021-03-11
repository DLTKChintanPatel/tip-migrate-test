// LINT_TAG 2DC4389FF0A640A3DE650670D5FF51BF9360CF8A26A762B73ABF58E13201500A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeTaskPlanTemplateListComponent from './fmeTaskPlanTemplateList.component';
import fmeTaskPlanTemplateListService from './fmeTaskPlanTemplateList.svc';

let fmetaskplantemplatelist = angular.module( 'fmetaskplantemplatelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmetaskplantemplate.fmetaskplantemplatelist', {
                //"abstract": true,
                "url":      '/fmetaskplantemplatelist',
                "template": '<fmetaskplantemplatelist></fmetaskplantemplatelist>'
            } );
    } )
    .directive( 'fmetaskplantemplatelist', fmeTaskPlanTemplateListComponent )
    .factory( 'fmeTaskPlanTemplateListService', fmeTaskPlanTemplateListService.factory );
export default fmetaskplantemplatelist;