// LINT_TAG C46A49E25E5A20340DCB2182898C1A9309760D7317B6BF2CC9530C7C82423849
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupTaskPlanTemplateComponent from './dmTypeCategoryRelation.component';
import ncTypeSetupTaskPlanTemplateService from './dmTypeCategoryRelation.svc';

let nctypesetuptaskplantemplate = angular.module( 'dmtypecategoryrelation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypecategoryrelation', {
                //"abstract": true,
                "url":      '/taskplantemplate',
                "template": '<dmtypecategoryrelation></dmtypecategoryrelation>'
            } );
    } )
    .directive( 'dmtypecategoryrelation', ncTypeSetupTaskPlanTemplateComponent )
    .factory( 'dmtypecategoryrelationService', ncTypeSetupTaskPlanTemplateService.factory );
export default nctypesetuptaskplantemplate;