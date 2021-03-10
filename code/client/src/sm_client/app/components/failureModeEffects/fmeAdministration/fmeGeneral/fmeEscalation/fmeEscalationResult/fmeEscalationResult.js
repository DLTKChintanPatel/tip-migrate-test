// LINT_TAG 94E595F1466F955B608806E7F703B0FF290FF47C6DB36AEF5CC0C3844449F122
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeEscalationResultComponent from './fmeEscalationResult.component';
import fmeEscalationResultService from './fmeEscalationResult.svc';

let fmeescalationresult = angular.module( 'fmeescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmeescalation.fmeescalationresult', {
                "url":      '/fmeescalationresult',
                "template": '<fmeescalationresult></fmeescalationresult>'
            } );
    } )
    .directive( 'fmeescalationresult', fmeEscalationResultComponent )
    .factory( 'fmeEscalationResultService', fmeEscalationResultService.factory );

export default fmeescalationresult;