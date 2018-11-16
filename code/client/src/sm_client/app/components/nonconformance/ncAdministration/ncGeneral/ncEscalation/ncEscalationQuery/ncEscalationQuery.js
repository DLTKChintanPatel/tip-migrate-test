// LINT_TAG 1539F20B74EEEC10A2C02D0E88AEC72C8EF0C3B5F53D9B8EE66FD9B2CA5EFDE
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