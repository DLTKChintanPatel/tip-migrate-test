// LINT_TAG 1539F20B74EEEC10A2C02D0E88AEC72C8EF0C3B5F53D9B8EE66FD9B2CA5EFDE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtEscalationQueryComponent from './gtEscalationQuery.component';
import gtEscalationQueryService from './gtEscalationQuery.svc';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';

let gtescalationquery = angular.module( 'gtescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gtescalation.gtescalationquery', {
                //"abstract": true,
                "url":      '/gtescalationquery',
                "template": '<gtescalationquery></gtescalationquery>'
            } );
    } )
    .directive( 'gtescalationquery', gtEscalationQueryComponent )
    .factory( 'gtEscalationQueryService', gtEscalationQueryService.factory );
export default gtescalationquery;