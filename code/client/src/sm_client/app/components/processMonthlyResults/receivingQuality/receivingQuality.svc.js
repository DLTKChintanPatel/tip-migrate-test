'use strict';
import $log from 'hlog';

class ReceivingQualityService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getReceivingQualityGridColumns(){
      let columns = [
                {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'receiverNum',
                    caption: 'Receiver Number'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'lotQty',
                    caption: 'Lot Quantity'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyAccepted',
                    caption: 'Quantity Accepted'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyRejected',
                    caption: 'Quantity Rejected'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyScrap',
                    caption: 'Quantity Scrapped'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'supplier',
                    caption: 'Supplier'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'siteCode',
                    caption: 'Site Code'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dateRec',
                    caption: 'Date Received'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'partNumber',
                    caption: 'Part Number'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dueDate',
                    caption: 'Date MRP Needed'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'poNumber',
                    caption: 'PO Number'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'lineNumber',
                    caption: 'PO Line Number'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dateCompleted',
                    caption: 'Date Completed'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'businessUnit',
                    caption: 'Business Unit'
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

			
