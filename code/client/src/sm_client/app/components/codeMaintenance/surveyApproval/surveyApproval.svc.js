// LINT_TAG D8EA55842A9A63201C7C2A0FC345F04B0EC02B71854BDF6E724AFC78953E184E
'use strict';
import $log from 'hlog';

class SupplierApprovalService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getSurveyApprovalClass(request) {
      return this.dataService.getSurveyApprovalClass(request).then(result => result.data);
  }

  createSurveyApprovalClass(request) {
      return this.dataService.createSurveyApprovalClass(request).then(result => result.data);
  }

  updateSurveyApprovalClass(request) {
      return this.dataService.updateSurveyApprovalClass(request).then(result => result.data);
  }

  reactivateSurveyApprovalClass(request){
      return this.dataService.reactivateSurveyApprovalClass(request).then(result => result.data);
  }

  deleteSurveyApprovalClass(request) {
      return this.dataService.deleteSurveyApprovalClass(request).then(result => result.data);
  }

  getSurveyApprovalGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'appClass',
                caption: lang.SURVEY_APPROVAL_CLASS
            }, 
            {
                alignment: 'center',
                dataField: 'appDescription',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'dateRevised',
                dataType: 'date',
                caption: lang.DATE_REVISED
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.revisedBy) {
                        container.append(`${options.data.revisedBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            }
        ];
        return columns;
  }

  static factory (dataService) {
    return new SupplierApprovalService(dataService);
  }
}

SupplierApprovalService.factory.$inject = ['dataService'];
export default SupplierApprovalService;