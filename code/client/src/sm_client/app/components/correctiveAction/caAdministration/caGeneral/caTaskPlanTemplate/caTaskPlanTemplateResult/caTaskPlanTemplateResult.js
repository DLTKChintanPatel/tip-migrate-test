// LINT_TAG 312A3E4247C16E05A84AB7BF613592CAF97F5C5314F6E16D31D9F8F4366E4919
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caTaskPlanTemplateResultComponent from './caTaskPlanTemplateResult.component';
import caTaskPlanTemplateResultService from './caTaskPlanTemplateResult.svc';
import caCodeFindForm from '../../../../../common/caCodeFindForm/caCodeFindForm';

// let cataskplantemplateresult = angular.module( 'cataskplantemplateresult', [
//     'ui.router',
//     'ui.bootstrap','cacodefindform'
// ] )

 // Temporary removed 'cacodefindform' to fix compilation issue with angular 13.
let cataskplantemplateresult = angular.module( 'cataskplantemplateresult', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cataskplantemplate.cataskplantemplateresult', {
                //"abstract": true,
                "url":      '/cataskplantemplateresult',
                "template": '<cataskplantemplateresult></cataskplantemplateresult>'
            } );
    } )
    .directive( 'cataskplantemplateresult', caTaskPlanTemplateResultComponent )
    .factory( 'caTaskPlanTemplateResultService', caTaskPlanTemplateResultService.factory );
export default cataskplantemplateresult;
