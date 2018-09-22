// LINT_TAG B345D12B7308E47A3DC6A18ADF733E8E29B46C81D0EC75F87DA6EECB495A01BF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationListComponent from './factoryToDefectRelationList.component';
import factoryToDefectRelationListService from './factoryToDefectRelationList.svc';

let factorytodefectrelationlist = angular.module( 'factorytodefectrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation.factorytodefectrelationlist', {
                //"abstract": true,
                "url":      '/factorytodefectrelationlist',
                "template": '<factorytodefectrelationlist></factorytodefectrelationlist>'
            } );
    } )
    .directive( 'factorytodefectrelationlist', factoryToDefectRelationListComponent )
    .factory( 'factoryToDefectRelationListService', factoryToDefectRelationListService.factory );
export default factorytodefectrelationlist;