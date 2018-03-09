'use strict';
import $log from 'hlog';

class QualitativeIndicatorService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getQICCodesList(request) {
      return this.dataService.getQICCodesList(request).then(result => result.data);
  }

  createQICCode(request) {
      return this.dataService.createQICCode(request).then(result => result.data);
  }

  updateQICCode(request) {
      return this.dataService.updateQICCode(request).then(result => result.data);
  }

  reactivateQICCode(request){
      return this.dataService.reactivateQICCode(request).then(result =>result.data);
  }

  deleteQICCodes(request) {
      return this.dataService.deleteQICCodes(request).then(result => result.data);
  }

  getQualitativeIndicatorGridColumns() {
        let columns = [
            {
              allowEditing: false,
              alignment: 'center',
              dataField: 'qicCode',
              caption: 'Qualitative Code'
            },
            {
              alignment: 'center',
              dataField: 'qicDesc',
              caption: 'Description'
            },
            {
              allowEditing: false,
              alignment: 'center',
              dataField: 'businessUnit',
              caption: 'Business Unit'
            }
        ];
        return columns;
  }


  static factory (dataService) {
    return new QualitativeIndicatorService(dataService);
  }
}

QualitativeIndicatorService.factory.$inject = ['dataService'];
export default QualitativeIndicatorService;

			
