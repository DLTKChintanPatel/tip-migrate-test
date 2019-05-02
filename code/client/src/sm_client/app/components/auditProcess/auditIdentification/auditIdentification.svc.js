// LINT_TAG 6BBB47B9B8913CA4C9083FA7B52B7C4278C37F23CD3035AD0401C9157476FECF
'use strict';
import $log from 'hlog';

class AuditIdentificationService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

    createOrUpdateAudit(request){
        return this.dataService.createOrUpdateAudit(request).then(result => result.data);
    }

    getAuditIdentificationData(request) {
        return this.dataService.getAuditIdentificationData(request).then(result => result.data);
    }

    validateSupplier(params){
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    saveAmAuditToCommodity(request){
        return this.dataService.saveAmAuditToCommodity(request).then(result => result.data);
    }

    deleteAmAuditToCommodity(request){
        return this.dataService.deleteAmAuditToCommodity(request).then(result => result.data);
    }

    saveAmAuditToPartNumber(request){
        return this.dataService.saveAmAuditToPartNumber(request).then(result => result.data);
    }

    deleteAmAuditToPartNumber(request){
        return this.dataService.deleteAmAuditToPartNumber(request).then(result => result.data);
    }

    savePartGroupList(request){
        return this.dataService.savePartGroupList(request).then(result => result.data);
    }

    deletePartGroupList(request){
        return this.dataService.deletePartGroupList(request).then(result => result.data);
    }

    saveProcessCodeList(request){
        return this.dataService.saveProcessCodeList(request).then(result => result.data);
    }

    deleteProcessCodeList(request){
        return this.dataService.deleteProcessCodeList(request).then(result => result.data);
    }

    auditInitiate(request){
        return this.dataService.auditInitiate(request).then(result => result.data);
    }

    getSavedCustomElementDataForAm ( request ) {
        return this.dataService.getSavedCustomElementDataForAm( request ).then( result => result.data );
    }

    saveCustomElementDataForAm ( request ) {
        return this.dataService.saveCustomElementDataForAm( request ).then( result => result.data );
    }
    
    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }
    
    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getProcessCodeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.PROCESS_CODE_DESCRIPTION
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownProcessCodeRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCommodityCodeListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE 
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.COMMODITY_CODE_DESCRIPTION
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownCommodityCodeRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartGroupListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP 
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.PART_GROUP_DESCRIPTION 
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPartGroupRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartNumberListGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER 
            }, {
                alignment: 'center',
                dataField: 'description',
                caption: lang.PART_NUMBER_DESCRIPTION 
            }, {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.whoModified) {
                        container.append(`${options.data.whoModified} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPartNumberRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }, {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            }, {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, {                    
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new AuditIdentificationService(dataService);
    }
}

AuditIdentificationService.factory.$inject = ['dataService'];
export default AuditIdentificationService;
