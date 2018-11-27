// LINT_TAG 49E0105837861EE3446927EF1A23BBA568F277DF3BD2C98DF5485B92C5DF34CA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationQueryComponent from './dmEscalationQuery.component';
import dmEscalationQueryService from './dmEscalationQuery.svc';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';

let dmescalationquery = angular.module( 'dmescalationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation.dmescalationquery', {
                //"abstract": true,
                "url":      '/dmescalationquery',
                "template": '<dmescalationquery></dmescalationquery>'
            } );
    } )
    .directive( 'dmescalationquery', dmEscalationQueryComponent )
    .factory( 'dmEscalationQueryService', dmEscalationQueryService.factory );
export default dmescalationquery;