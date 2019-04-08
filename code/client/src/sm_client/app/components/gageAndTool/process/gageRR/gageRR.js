// LINT_TAG 6C339CC710645E59BA2794A6883051D161038CF192A3EF06B473B637C67FDF48
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRComponent from './gageRR.component.js';
import gageRRDomain from './gageRR.domain.js';
import gageRRService from './gageRR.svc.js';
import 'angular-ui-sortable';
import gageRRQuery from './gageRRQuery/gageRRQuery.js';
import gageRRList from './gageRRList/gageRRList.js';
// import gageRRBody from './gageRRBody/gageRRBody.js';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import assetFamilyFindForm from '../../../common/assetFamilyFindForm/assetFamilyFindForm';


let gageRR = angular.module( 'app.gagerr', [
    'ui.router',
    'ui.bootstrap',
    gageRRQuery.name,
    gageRRList.name,
    'partnumberfindform', 'customerfindform','assetnumberfindform',
    'assetfamilyfindform'
    // gageRRBody.name,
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
