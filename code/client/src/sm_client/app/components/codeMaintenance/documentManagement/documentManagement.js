// LINT_TAG 7C7950ED771C0EBEBD72DDA34C5515D445BF575886A77FFBC69CA5E3C0E41998
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmList from './dmList/dmList';
import dmApprovals from './dmApprovals/dmApprovals';
import dmRelease from './dmRelease/dmRelease';
import dmReleasedDocument from './dmReleasedDocument/dmReleasedDocument';
import dmActionHistory from './dmActionHistory/dmActionHistory';
import dmEvaluation from './dmEvaluation/dmEvaluation';
import documentManagementDomain from './documentManagement.domain';
import documentManagementService from './documentManagement.svc';
import documentManagementComponent from './documentManagement.Component';
import 'angular-ui-sortable';
import dmAssociatedChildDocument from './dmEvaluation/dmAssociatedChildDocument/dmAssociatedChildDocument';
import dmAssociatedCustomers from './dmEvaluation/dmAssociatedCustomers/dmAssociatedCustomers';
import dmAssociatedPartNumbers from './dmEvaluation/dmAssociatedPartNumbers/dmAssociatedPartNumbers';
import dmAssociatedSuppliers from './dmEvaluation/dmAssociatedSuppliers/dmAssociatedSuppliers';
import dmParentDocument from './dmEvaluation/dmParentDocument/dmParentDocument';
import dmSecondaryDocument from './dmEvaluation/dmSecondaryDocument/dmSecondaryDocument';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';


let documentManagement = angular.module( 'app.documentmanagement', [
    'ui.router',
    'ui.bootstrap',
    dmList.name,
    dmApprovals.name,
    dmRelease.name,
    dmReleasedDocument.name,
    dmActionHistory.name,
    dmEvaluation.name,
    dmAssociatedChildDocument.name,
    dmAssociatedCustomers.name,
    dmAssociatedPartNumbers.name,
    dmAssociatedSuppliers.name,
     dmParentDocument.name,
    dmSecondaryDocument.name,
    'reassigneefindform',
    'infodrilldownform',
    'loginidfindform',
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
                        console.log(scope.fileread );
                        angular.element( '#DmattachmentSelect' ).modal( 'hide' );
                        scope.$parent.vm.domain.filenameUpload= scope.fileread.name;
                        scope.$parent.vm.domain.documentBean.docTitle = scope.fileread.name;
                        scope.$parent.vm.domain.documentBean.filename = scope.fileread.name;
                        scope.$parent.vm.$state.go("app.documentmanagement.dmevaluation.dmparentdocument");
                    });
                });
            }
        }
    }]);
export default documentManagement;