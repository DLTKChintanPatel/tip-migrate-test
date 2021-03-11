// LINT_TAG EE12B4B187C331A872F7EEA78DF845E462898F1D3A569B66C2B2A2B0CD9D6FF4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeTaskPlanTemplateResultComponent from './fmeTaskPlanTemplateResult.component';
import fmeTaskPlanTemplateResultService from './fmeTaskPlanTemplateResult.svc';
import fmetaskplanfindform from '../../../common/fmeTaskCodeFindForm/fmeTaskCodeFindForm';
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let fmetaskplantemplateresult = angular.module( 'fmetaskplantemplateresult', [
    'ui.router',
    'ui.bootstrap',
    fmetaskplanfindform.name,
    reassigneeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmetaskplantemplate.fmetaskplantemplateresult', {
                //"abstract": true,
                "url":      '/fmetaskplantemplateresult',
                "template": '<fmetaskplantemplateresult></fmetaskplantemplateresult>'
            } );
    } )
    .directive( 'fmetaskplantemplateresult', fmeTaskPlanTemplateResultComponent )
    .factory( 'fmeTaskPlanTemplateResultService', fmeTaskPlanTemplateResultService.factory );
export default fmetaskplantemplateresult;