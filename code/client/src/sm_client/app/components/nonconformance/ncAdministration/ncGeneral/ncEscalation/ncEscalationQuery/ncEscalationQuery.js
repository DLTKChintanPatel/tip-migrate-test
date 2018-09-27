// LINT_TAG 9D437FBD4ED08AB901CD46582032199981D7CF54F60457D9795D6237398399AF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationQueryComponent from './ncEscalationQuery.component';
import ncEscalationQueryService from './ncEscalationQuery.svc';
import  openNcNumberFindForm  from '../../../../../common/nonconformanceFindForm/nonconformanceFindForm';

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