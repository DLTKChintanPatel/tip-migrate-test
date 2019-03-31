// LINT_TAG EB0C7EB66F7FAECF755407FE671C82F400CA02DB01B08A0BFD0370DDD49CD333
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

  getQualitativeIndicatorGridColumns(lang, $scope, $compile) {
        let columns = [
            {
              allowEditing: false,
              alignment: 'center',
              dataField: 'qicCode',
              caption: lang.QUALITATIVE_CODE
            },
            {
              alignment: 'center',
              dataField: 'qicDesc',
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
    return new QualitativeIndicatorService(dataService);
  }
}

QualitativeIndicatorService.factory.$inject = ['dataService'];
export default QualitativeIndicatorService;

			
