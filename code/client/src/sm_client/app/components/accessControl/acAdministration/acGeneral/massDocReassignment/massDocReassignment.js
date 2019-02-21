// LINT_TAG BFD2839FE7485A13F37C2FBD2151A6F27DAF6D401B23FD801D8CDB6A05CB16FE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import massDocReassignmentComponent from './massDocReassignment.component';
import 'angular-sanitize';
import massDocReassignmentService from './massDocReassignment.svc';
import massDocReassignmentQuery from './massDocReassignmentQuery/massDocReassignmentQuery';
import massDocReassignmentList from './massDocReassignmentList/massDocReassignmentList';
import massDocReassignmentDomain from './massDocReassignment.domain';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';

import 'angular-ui-sortable';

let massDocReassignment = angular.module('app.massdocreassignment', [
    'ui.router',
    'ui.bootstrap',
    massDocReassignmentQuery.name,
    massDocReassignmentList.name,
    loginIdFindForm.name, 
    reassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.massdocreassignment', {
                abstract: true,
                url: '/massdocreassignment',
                template: '<massdocreassignment></massdocreassignment>',

            });
    })
.directive('massdocreassignment', massDocReassignmentComponent)
.factory('massdocreassignmentdomain', massDocReassignmentDomain.factory)
.factory('massdocreassignmentservice', massDocReassignmentService.factory)
export default massDocReassignment;
