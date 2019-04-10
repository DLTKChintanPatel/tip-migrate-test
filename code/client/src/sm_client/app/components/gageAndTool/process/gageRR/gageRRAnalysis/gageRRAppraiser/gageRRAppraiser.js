// LINT_TAG 56AA65E7FA5789FA6A6DBAB4FC8FFA2E34EC2BEE4C5A8EDBB69178AED6BB53F8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRAppraiserComponent from './gageRRAppraiser.component';
import gageRRAppraiserService from './gageRRAppraiser.svc';
import 'angular-ui-sortable';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
import partNumberFindForm from '../../../../../common/partNumberFindForm/partNumberFindForm';


let gageRRAppraiser = angular.module( 'gageRRAppraiser', [
    'ui.router', 'ui.bootstrap', loginIdFindForm.name, partNumberFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerr.gagerranalysis.gagerrappraiser', {
                "abstract": false,
                "url":      '/gagerrappraiser',
                "template": '<gagerrappraiser></gagerrappraiser>'
            } );
    } )
    .directive( 'gagerrappraiser', gageRRAppraiserComponent )
    .factory( 'gageRRAppraiserService', gageRRAppraiserService.factory );
export default gageRRAppraiser;