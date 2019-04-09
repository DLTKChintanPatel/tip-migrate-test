// LINT_TAG 33A1CBE7EED849CA482D25176179CCC2700AD73BDA7EBE8334D37CA6D8110C92
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRComponent from './gageRR.component';
import gageRRDomain from './gageRR.domain';
import gageRRService from './gageRR.svc';
import 'angular-ui-sortable';
import gageRRQuery from './gageRRQuery/gageRRQuery';
import gageRRList from './gageRRList/gageRRList';
import gageRRAnalysis from './gageRRAnalysis/gageRRAnalysis';
//
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import assetFamilyFindForm from '../../../common/assetFamilyFindForm/assetFamilyFindForm';


let gageRR = angular.module( 'app.gagerr', [
    'ui.router',
    'ui.bootstrap',
    gageRRQuery.name,
    gageRRList.name,
    'gageRRAnalysis',
    'partnumberfindform', 'customerfindform','assetnumberfindform',
    'assetfamilyfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerr', {
                "abstract": true,
                "url":      '/gagerr',
                "template": '<gagerr></gagerr>'
            } );
    } )
    .directive( 'gagerr', gageRRComponent )
    .factory( 'gagerrdomain', gageRRDomain.factory )
    .factory( 'gagerrservice', gageRRService.factory );
export default gageRR;
