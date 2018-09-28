// LINT_TAG 9AB2525E53A581171E031A86FA27F2D24326DB22372B2C98633EDDC97CAD9ADD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationResultComponent from './ncEscalationResult.component';
import ncEscalationResultService from './ncEscalationResult.svc';

let ncescalationresult = angular.module( 'ncescalationresult', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncescalation.ncescalationresult', {
                //"abstract": true,
                "url":      '/ncescalationresult',
                "template": '<ncescalationresult></ncescalationresult>'
            } );
    } )
    .directive( 'ncescalationresult', ncEscalationResultComponent )
    .factory( 'ncEscalationResultService', ncEscalationResultService.factory );
export default ncescalationresult;