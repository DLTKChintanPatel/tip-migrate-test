// LINT_TAG 23C678ED6C2DB713EB7969B5D6E05470347D9CB910BB94361F122FEA09CE59D4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import sessionVariables from './sessionVariables/sessionVariables';
import documentManagementDomain from './documentManagement.domain';
import documentManagementService from './documentManagement.svc';
import documentManagementComponent from './documentManagement.Component';
import 'angular-ui-sortable';
import dmProcess from './dmProcess/dmProcess';

let documentManagement = angular.module( 'app.documentmanagement', [
    'ui.router',
    'ui.bootstrap',
    dmProcess.name,
    sessionVariables.name,
    'attachmentBar'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.documentmanagement', {
                "abstract": true,
                "url":      '/documentmanagement',
                "template": '<documentmanagement></documentmanagement>'
            } );
    } )
    .directive( 'documentmanagement', documentManagementComponent )
    .factory( 'documentManagementdomain', documentManagementDomain.factory )
    .factory( 'documentManagementservice', documentManagementService.factory )
    .directive("fileread", [function () {
        return {
            scope: {
                fileread: "="
            },
            link: function (scope, element, attributes) {
                element.bind("change", function (changeEvent) {
                    scope.$apply(function () {
                        scope.fileread = changeEvent.target.files[0];
                        angular.element( '#DmattachmentSelect' ).modal( 'hide' );
                        scope.$parent.vm.domain.filenameUpload= scope.fileread.name;
                        scope.$parent.vm.domain.dmData.dmRecord.docTitle = scope.fileread.name;
                        scope.$parent.vm.domain.dmData.dmRecord.filename = scope.fileread.name;
                        scope.$parent.vm.$state.go("app.documentmanagement.dmevaluation.dmparentdocument");
                    });
                });
            }
        }
    }]);
export default documentManagement;