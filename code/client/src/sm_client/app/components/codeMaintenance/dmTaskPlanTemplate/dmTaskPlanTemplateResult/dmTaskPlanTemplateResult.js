// LINT_TAG 18749B00C10B8A10E32A7F515A0BEAD805E052AB64DCD66B704590359CF9725C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskPlanTemplateResultComponent from './dmTaskPlanTemplateResult.component';
import dmTaskPlanTemplateResultService from './dmTaskPlanTemplateResult.svc';
import dmtaskplanfindform from '../../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';

let dmtaskplantemplateresult = angular.module( 'dmtaskplantemplateresult', [
    'ui.router',
    'ui.bootstrap',
    dmtaskplanfindform.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtaskplantemplate.dmtaskplantemplateresult', {
                //"abstract": true,
                "url":      '/dmtaskplantemplateresult',
                "template": '<dmtaskplantemplateresult></dmtaskplantemplateresult>'
            } );
    } )
    .directive( 'dmtaskplantemplateresult', dmTaskPlanTemplateResultComponent )
    .factory( 'dmTaskPlanTemplateResultService', dmTaskPlanTemplateResultService.factory );
export default dmtaskplantemplateresult;