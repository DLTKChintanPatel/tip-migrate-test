// LINT_TAG A14FE323E89BABDBDBD17EB412150DD4C05A0F3E999AEC2BD2227D13652B9AEF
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