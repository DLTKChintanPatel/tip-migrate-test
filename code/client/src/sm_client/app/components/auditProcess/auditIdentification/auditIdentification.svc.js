// LINT_TAG 55071E9AD3145DFBA7205E373EA8663A7B99A27763D9396E51807E7632EB76CD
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
