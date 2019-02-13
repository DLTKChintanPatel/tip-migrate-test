// LINT_TAG DDAAD1B5E089FB13C98707FEC71A06FBEAE8A7CBBAB02500F8A00E742E9A6BB2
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