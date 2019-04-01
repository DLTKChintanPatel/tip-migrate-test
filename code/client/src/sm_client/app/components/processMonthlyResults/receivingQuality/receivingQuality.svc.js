// LINT_TAG 6F6AFD4032426A1D1F3383547AEAC1968B3D4472AFA9C87AB0F0FA6F8204D37B
'use strict';
import $log from 'hlog';

class ReceivingQualityService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getProcessMonthlyResultsData(request) {
    $log.info('request: ',request);
    return this.dataService.getProcessMonthlyResultsData(request).then(result => result.data);
 }

  getReceivingQualityGridColumns(lang){
      let columns = [
                {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'supplier',
                    caption: lang.SUPPLIER
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'siteCode',
                    caption: lang.SITE_CODE
                },
                {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'receiverNum',
                    caption: lang.RECEIVER_NUMBER
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'lotQty',
                    caption: lang.LOT_QUANTITY
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyAccepted',
                    caption: lang.QUANTITY_ACCEPTED
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyRejected',
                    caption: lang.QUANTITY_REJECTED
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyScrap',
                    caption: lang.QUANTITY_SCRAPPED
                },
                {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dateRec',
                    dataType : 'date',
                    caption: lang.DATE_RECEIVED
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'partNumber',
                    caption: lang.PART_NUMBER
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dueDate',
                    dataType : 'date',
                    caption: lang.DATE_MRP_NEEDED
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'poNumber',
                    caption: lang.PO_NUMBER
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'lineNumber',
                    caption: lang.PO_LINE_NUMBER
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dateCompleted',
                    dataType : 'date',
                    caption: lang.DATE_COMPLETED
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'businessUnit',
                    caption: lang.BUSINESS_UNIT
                }
            ];
          return columns; 
  }

  static factory (dataService) {
    return new ReceivingQualityService(dataService);
  }
}

ReceivingQualityService.factory.$inject = ['dataService'];
export default ReceivingQualityService;

			
