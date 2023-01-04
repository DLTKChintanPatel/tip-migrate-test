// LINT_TAG 49A067F1BE1A041F0EB708E3A4D72CFF33210EF3D643CFCDE3C9CB75ECA2D168
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chProductComplaintService from '../../../../../chProductComplaint/chProductComplaint.svc';
import controller from '../../../../../chProductComplaint/chProductComplaint.controller';
import template from '../../../../../chProductComplaint/chProductComplaint.html-modified.js';

let chTypeUiConfigProductComplaintComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let chTypeUiConfigProductComplaint = angular.module( 'chTypeUiConfigProductComplaint', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chtype.chtypeuiconfig.productcomplaint', {
                "url":      '/productcomplaint',
                "template": '<chtypeuiconfigproductcomplaint></chtypeuiconfigproductcomplaint>'
            } );
    } )
    .directive( 'chtypeuiconfigproductcomplaint', chTypeUiConfigProductComplaintComponent )
    .factory( 'chProductComplaintService', chProductComplaintService.factory );

export default chTypeUiConfigProductComplaint;