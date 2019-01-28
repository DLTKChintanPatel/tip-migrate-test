// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterPropertyRecordComponent from './gtMasterPropertyRecord.component';
import gtMasterPropertyRecordService from './gtMasterPropertyRecord.svc';
import fedSupllyClassificationFindForm from './../../../common/fedSupllyClassificationFindForm/fedSupllyClassificationFindForm';
import FedSupllyCodeFindForm from './../../../common/fedSupllyCodeFindForm/fedSupllyCodeFindForm';
import assetClassifictaionFindForm from './../../../common/assetClasificationFindForm/assetClasificationFindForm';
let gtMasterPropertyRecord = angular.module('gtMasterPropertyRecord', [
	'ui.router','dx','ngSanitize','app.common', 'grid', fedSupllyClassificationFindForm.name, FedSupllyCodeFindForm.name, assetClassifictaionFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterpropertyrecord', {
                url: '/gtmasterpropertyrecord',
                template: '<gtmasterpropertyrecord></gtmasterpropertyrecord>'
            });
    })
.directive('gtmasterpropertyrecord', gtMasterPropertyRecordComponent)
.factory('gtmasterpropertyrecordService', gtMasterPropertyRecordService.factory);

export default gtMasterPropertyRecord;
