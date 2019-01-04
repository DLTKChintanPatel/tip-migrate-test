// LINT_TAG 77BD485F16098723C55ACF4F1544812F96D12862C5F14B8EDC63BAE0067C797D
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