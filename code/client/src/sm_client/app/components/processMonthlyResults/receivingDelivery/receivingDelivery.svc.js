'use strict';
import $log from 'hlog';

class ReceivingDeliveryService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getReceivingDeliveryGridColumns(){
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
                    dataField: 'partNumber',
                    caption: 'Part Number'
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
                    dataField: 'status',
                    caption: 'Status'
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
                    dataField: 'dueDate',
                    caption: 'Date MRP Needed'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'scheduleDate',
                    caption: 'Date Scheduled'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'dateOrgPromised',
                    caption: 'Date Originally Promised'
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
                    dataField: 'ratingFactor',
                    caption: 'Rating Factor'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'daysEarly',
                    caption: 'Days Early'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'daysLate',
                    caption: 'Days Late'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyEarly',
                    caption: 'Quantity Early'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'qtyLate',
                    caption: 'Quantity Late'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'srLotQty',
                    caption: 'Lot Quantity'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'lotsEarly',
                    caption: 'Lots Early'
                }, {
                    allowEditing: false,
                    cssClass: 'readonly',
                    alignment: 'center',
                    dataField: 'lotsLate',
                    caption: 'Lots Late'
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
    return new ReceivingDeliveryService(dataService);
  }
}

ReceivingDeliveryService.factory.$inject = ['dataService'];
export default ReceivingDeliveryService;

			
