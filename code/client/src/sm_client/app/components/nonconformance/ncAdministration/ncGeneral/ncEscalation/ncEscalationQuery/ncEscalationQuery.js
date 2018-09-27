// LINT_TAG 1D668526422112CCFBF376FA6E7B6B6F14770FA0D0C1DE345600FFA27FA411F4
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