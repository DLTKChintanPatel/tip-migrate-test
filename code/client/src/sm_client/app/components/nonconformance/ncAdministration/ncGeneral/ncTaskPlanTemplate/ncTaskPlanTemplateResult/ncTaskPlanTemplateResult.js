// LINT_TAG 18749B00C10B8A10E32A7F515A0BEAD805E052AB64DCD66B704590359CF9725C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTaskPlanTemplateResultComponent from './ncTaskPlanTemplateResult.component';
import ncTaskPlanTemplateResultService from './ncTaskPlanTemplateResult.svc';
import ncTaskCodeFindForm from '../../../../../common/ncTaskCodeFindForm/ncTaskCodeFindForm';

let nctaskplantemplateresult = angular.module( 'nctaskplantemplateresult', [
    'ui.router',
    'ui.bootstrap', ncTaskCodeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctaskplantemplate.nctaskplantemplateresult', {
                //"abstract": true,
                "url":      '/nctaskplantemplateresult',
                "template": '<nctaskplantemplateresult></nctaskplantemplateresult>'
            } );
    } )
    .directive( 'nctaskplantemplateresult', ncTaskPlanTemplateResultComponent )
    .factory( 'ncTaskPlanTemplateResultService', ncTaskPlanTemplateResultService.factory );
export default nctaskplantemplateresult;