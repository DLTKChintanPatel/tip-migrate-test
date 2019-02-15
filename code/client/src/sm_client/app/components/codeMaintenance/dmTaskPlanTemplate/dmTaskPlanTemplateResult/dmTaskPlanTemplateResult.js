// LINT_TAG 28002CA01701032FB23179EFEDCC6969F3D5EFBE776DBB87A4D3A27F75B97AB7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskPlanTemplateResultComponent from './dmTaskPlanTemplateResult.component';
import dmTaskPlanTemplateResultService from './dmTaskPlanTemplateResult.svc';
import dmtaskplanfindform from '../../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let dmtaskplantemplateresult = angular.module( 'dmtaskplantemplateresult', [
    'ui.router',
    'ui.bootstrap',
    dmtaskplanfindform.name,
    reassigneeFindForm.name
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