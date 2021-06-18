// LINT_TAG FAC35AA0543D62BAEFC96045720E8F6E70563B6016492415436F72D656F401E6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import rskEscalationQueryComponent from './rskEscalationQuery.component';
import rskEscalationQueryService from './rskEscalationQuery.svc';

let rskescalationquery = angular.module( 'rskescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rskescalation.rskescalationquery', {
                "url":      '/rskescalationquery',
                "template": '<rskescalationquery></rskescalationquery>'
            } );
    } )
    .directive( 'rskescalationquery', rskEscalationQueryComponent )
    .factory( 'rskEscalationQueryService', rskEscalationQueryService.factory );

export default rskescalationquery;