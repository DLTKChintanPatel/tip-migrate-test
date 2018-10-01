// LINT_TAG C7071E637670FD76E664D014FEEB89183003396FD64B5DFF63AB95019E1686A8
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