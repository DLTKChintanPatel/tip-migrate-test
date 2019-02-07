// LINT_TAG 22D8E07C2B609AC17D17E85C237C31D6AC36E5DA97F96C6D4821D5F87810DBC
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