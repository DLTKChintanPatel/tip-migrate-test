// LINT_TAG A9F3BDA1D74460924945A3558F7051E305650B012A839D0E3D2AB4EF4A4BC25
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