'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import ipInspectionComponent from './ipinspection.component';
import IpInspectionList from './ipInspectionList/ipInspectionList';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';
import IpshowHeader from './ipshowheader/ipshowheader';
import Iptraceability from './iptraceability/iptraceability';
import IpncCriteriaSelect from './ipnccriteriaselect/ipnccriteriaselect';
import IpInspectionDomain from './ipinspection.domain';

import attachmentBarModule from '../attachmentBar/attachmentBar';


let ipInspectionModule = angular.module('app.ipinspection',[
    //'attachmentBar',
    'ui.router',
    'ui.bootstrap',
        IpInspectionList.name,
    IpinspectionDetail.name,
    IpshowHeader.name,
    Iptraceability.name,
    IpncCriteriaSelect.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspection', {
                abstract: true,
                url: '/ipinspection',
                template: '<ipinspection></ipinspection>'
            });
    })
    .directive('ipinspection', ipInspectionComponent)
    .factory('ipInspection', IpInspectionDomain.factory);


export default ipInspectionModule;
