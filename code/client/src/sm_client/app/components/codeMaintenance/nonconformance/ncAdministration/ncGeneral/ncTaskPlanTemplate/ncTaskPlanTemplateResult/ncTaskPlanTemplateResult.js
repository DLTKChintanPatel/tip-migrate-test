// LINT_TAG 1F0CAB17A40421AF4D6FFB256AAF08CF8BB5953ED10D0E3BB80BD57C9A37F296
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
    'ui.bootstrap','nctaskcodefindform'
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