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

  getSurveyApprovalGridColumns(lang) {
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
                caption: lang.DATE_REVISED
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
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