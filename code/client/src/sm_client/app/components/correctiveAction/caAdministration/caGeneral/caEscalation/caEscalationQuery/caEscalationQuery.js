// LINT_TAG 1539F20B74EEEC10A2C02D0E88AEC72C8EF0C3B5F53D9B8EE66FD9B2CA5EFDE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caEscalationQueryComponent from './caEscalationQuery.component';
import caEscalationQueryService from './caEscalationQuery.svc';
import  openNcNumberFindForm  from '../../../../../common/nonconformanceFindForm/nonconformanceFindForm';

let caescalationquery = angular.module( 'caescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.caescalation.caescalationquery', {
                //"abstract": true,
                "url":      '/caescalationquery',
                "template": '<caescalationquery></caescalationquery>'
            } );
    } )
    .directive( 'caescalationquery', caEscalationQueryComponent )
    .factory( 'caEscalationQueryService', caEscalationQueryService.factory );
export default caescalationquery;