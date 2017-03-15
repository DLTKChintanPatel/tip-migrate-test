'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ipinspectiondetailComponent from './ipinspectiondetail.component';
import ipInspectionDetailService from './ipinspectiondetail.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import attachmentBarModule from '../../attachmentBar/attachmentBar';

let ipinspectiondetailModule = angular.module('ipinspectiondetail', [
	'attachmentBar', 
    'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspection.ipinspectiondetail', {
                url: '/ipinspectiondetail',
                params: { data: null, fromState: null, readOnly: false },
                template: '<ipinspectiondetail></ipinspectiondetail>'
                //  ,onExit: function() {
                //      ipinspectiondetailComponent.controller.getTest();  //Can't call Controller methods from here. Can use a service.  Better to use $scope.$on in controller().
                //      }
                })
    })
    .directive('ipinspectiondetail', ipinspectiondetailComponent)
    .factory('ipDetailService',ipInspectionDetailService.factory);

export default ipinspectiondetailModule;
