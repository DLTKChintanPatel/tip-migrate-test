// LINT_TAG A961EDA27C2BBFF1A03767F51835EA68C57ED7F3D6637A2EA36E0D2DE3FD2BD4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationQueryComponent from './dmEscalationQuery.component';
import dmEscalationQueryService from './dmEscalationQuery.svc';
import dmTypeFindForm from '../../../common/dmTypeFindForm/dmTypeFindForm';
import  dmNumberFindForm  from '../../../common/dmNumberFindForm/dmNumberFindForm';
let dmescalationquery = angular.module( 'dmescalationquery', [
    'ui.router',
    'ui.bootstrap', dmTypeFindForm.name, dmNumberFindForm.name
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