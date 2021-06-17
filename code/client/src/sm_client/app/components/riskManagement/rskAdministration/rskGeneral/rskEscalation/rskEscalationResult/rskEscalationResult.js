// LINT_TAG DCAF45CB8C7A3814FD08486484907F3F678FC96F6A7C862F1EB74A017BD0B5A1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskEscalationResultComponent from './rskEscalationResult.component';
import rskEscalationResultService from './rskEscalationResult.svc';

let rskescalationresult = angular.module( 'rskescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskescalation.rskescalationresult', {
                "url":      '/rskescalationresult',
                "template": '<rskescalationresult></rskescalationresult>'
            } );
    } )
    .directive( 'rskescalationresult', rskEscalationResultComponent )
    .factory( 'rskEscalationResultService', rskEscalationResultService.factory );

export default rskescalationresult;