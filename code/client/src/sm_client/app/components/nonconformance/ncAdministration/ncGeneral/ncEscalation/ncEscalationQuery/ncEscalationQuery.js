// LINT_TAG 357FEEC5AD7FB1B5EB79BB8FCCD772FBA089D224E2D353DA013C7BA1A268445C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationQueryComponent from './ncEscalationQuery.component';
import ncEscalationQueryService from './ncEscalationQuery.svc';

let ncescalationquery = angular.module( 'ncescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncescalation.ncescalationquery', {
                //"abstract": true,
                "url":      '/ncescalationquery',
                "template": '<ncescalationquery></ncescalationquery>'
            } );
    } )
    .directive( 'ncescalationquery', ncEscalationQueryComponent )
    .factory( 'ncEscalationQueryService', ncEscalationQueryService.factory );
export default ncescalationquery;