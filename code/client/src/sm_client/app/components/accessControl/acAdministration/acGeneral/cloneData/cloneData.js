// LINT_TAG 7DD7289DA5625A55C28EC98075001CC2620CB72D257CE16BA9A0E083958814DC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cloneDataComponent from './cloneData.component.js';
import cloneDataDomain from './cloneData.domain';
import cloneDataService from './cloneData.svc';
import 'angular-ui-sortable';
import exportData from './exportData/exportData';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let cloneData = angular.module( 'app.cloneData', [
    'ui.router',
    'ui.bootstrap',  
    exportData.name, 
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.clonedata', {
                "abstract": true,
                "url":      '/clonedata',
                params: {
                    accessType: null,
                },
                "template": '<clonedata></clonedata>'
            } );
    } )
    .directive( 'clonedata', cloneDataComponent )
    .factory( 'clonedatadomain', cloneDataDomain.factory )
    .factory( 'clonedataservice', cloneDataService.factory );
export default cloneData;