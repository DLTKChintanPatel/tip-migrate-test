// LINT_TAG 9EE97B03436C5436B3FC860F5B4150FE5780F6F61B04BE4DD4DE8915B1DBB0C0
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