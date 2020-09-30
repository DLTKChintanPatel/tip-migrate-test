// LINT_TAG 9EE97B03436C5436B3FC860F5B4150FE5780F6F61B04BE4DD4DE8915B1DBB0C0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import apqEscalationResultComponent from './apqEscalationResult.component';
import apqEscalationResultService from './apqEscalationResult.svc';

let apqescalationresult = angular.module( 'apqescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqescalation.apqescalationresult', {
                "url":      '/apqescalationresult',
                "template": '<apqescalationresult></apqescalationresult>'
            } );
    } )
    .directive( 'apqescalationresult', apqEscalationResultComponent )
    .factory( 'apqEscalationResultService', apqEscalationResultService.factory );

export default apqescalationresult;