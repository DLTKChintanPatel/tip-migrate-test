// LINT_TAG 756C8F7B6646704358038BBA270E0D01E23069194A26E7561F6D7FE866EA41B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cmEscalationComponent from './cmEscalation.component.js';
import cmEscalationDomain from './cmEscalation.domain';
import cmEscalationService from './cmEscalation.svc';
import 'angular-ui-sortable';
import cmEscalationQuery from './cmEscalationQuery/cmEscalationQuery';
import cmEscalationList from './cmEscalationList/cmEscalationList';
import cmEscalationResult from './cmEscalationResult/cmEscalationResult';

let cmEscalation = angular.module( 'app.cmescalation', [
    'ui.router',
    'ui.bootstrap',
    cmEscalationList.name,
    cmEscalationQuery.name,
    cmEscalationResult.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmescalation', {
                "abstract": true,
                "url":      '/cmescalation',
                "template": '<cmescalation></cmescalation>'
            } );
    } )
    .directive( 'cmescalation', cmEscalationComponent )
    .factory( 'cmescalationdomain', cmEscalationDomain.factory )
    .factory( 'cmescalationservice', cmEscalationService.factory );

export default cmEscalation;