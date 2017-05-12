'use strict';
import $log from 'hlog';

class AuditResultService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getCriteria(request) {
    return this.dataService.getAuditCriteria(request).then(result => result.data);
  }

  getAuditResultGridColumns(){
      let columns = [
                {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'amResult.critCode',
                    caption: 'Criteria Code'
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'critDesc',
                    caption: 'Description'
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'minScore',
                    caption: 'Minimum'
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'maxScore',
                    caption: 'Maximum'
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'weight',
                    caption: 'Weight'
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'Score',
                    caption: 'Score'
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'Weighted Score',
                    caption: 'Weighted Score'
                }, {
                    alignment: 'center',
                    dataField: 'amResult.pfCode',
                    caption: 'Pass or Fail',
                    cellTemplate: function (container, options) {
                        container.addClass('tip-blue-background');
                        container[0].innerText = options.data.amResult.pfCode? options.data.amResult.pfCode : "";
                    } 
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'amResult.caRequired',
                    caption: 'CA Required'
                }, {                
                    alignment: 'center',
                    dataField: 'amResult.operationStatus',
                    caption: 'Criteria Status',
                    cellTemplate: function (container, options) {
                        container.addClass('tip-blue-background');
                        container[0].innerText = options.data.amResult.operationStatus? options.data.amResult.operationStatus : "";
                    } 
                }, {
                    allowEditing: false,
                    alignment: 'center',
                    dataField: 'amResult.caNumber',
                    caption: 'CA Number'
                }
            ];
          return columns; 
  }

  loadDeafaultUiLayoutObj( ){
      let layout={
            "primary" :[{
              "id": 1,
              "elementType": "text",
              "displayLabelID": "Lot Code",
              "isVisible": "",
              "isReadOnly": "",
              "isDiabled": "",
              "isRequired": "",
              "isAdminEditable": "",
              "isHalfColumn": "",
              "bindValue": "",
              "dropdownSelection": "",
              "radioOptions": "",
              "attachmentSettings": "",
              "attachmentSaveEvent": "",
              "buttonEvent": ""
          },
          {
              "id": 2,
              "elementType": "text",
              "displayLabelID": "Lot Code",
              "isVisible": "",
              "isReadOnly": "",
              "isDiabled": "",
              "isRequired": "",
              "isAdminEditable": "",
              "isHalfColumn": "",
              "bindValue": "",
              "dropdownSelection": "",
              "radioOptions": "",
              "attachmentSettings": "",
              "attachmentSaveEvent": "",
              "buttonEvent": ""
          }],
          "standard" :[{
              "id": 1,
              "elementType": "text",
              "displayLabelID": "Lot Code",
              "isVisible": "",
              "isReadOnly": "",
              "isDiabled": "",
              "isRequired": "",
              "isAdminEditable": "",
              "isHalfColumn": "",
              "bindValue": "",
              "dropdownSelection": "",
              "radioOptions": "",
              "attachmentSettings": "",
              "attachmentSaveEvent": "",
              "buttonEvent": ""
          },
          {
              "id": 2,
              "elementType": "text",
              "displayLabelID": "Lot Code",
              "isVisible": "",
              "isReadOnly": "",
              "isDiabled": "",
              "isRequired": "",
              "isAdminEditable": "",
              "isHalfColumn": "",
              "bindValue": "",
              "dropdownSelection": "",
              "radioOptions": "",
              "attachmentSettings": "",
              "attachmentSaveEvent": "",
              "buttonEvent": ""
          }],
           "admin" :[{
              "id": 1,
              "elementType": "text",
              "displayLabelID": "Lot Code",
              "isVisible": "",
              "isReadOnly": "",
              "isDiabled": "",
              "isRequired": "",
              "isAdminEditable": "",
              "isHalfColumn": "",
              "bindValue": "",
              "dropdownSelection": "",
              "radioOptions": "",
              "attachmentSettings": "",
              "attachmentSaveEvent": "",
              "buttonEvent": ""
          },
          {
              "id": 2,
              "elementType": "text",
              "displayLabelID": "Lot Code",
              "isVisible": "",
              "isReadOnly": "",
              "isDiabled": "",
              "isRequired": "",
              "isAdminEditable": "",
              "isHalfColumn": "",
              "bindValue": "",
              "dropdownSelection": "",
              "radioOptions": "",
              "attachmentSettings": "",
              "attachmentSaveEvent": "",
              "buttonEvent": ""
          }]
      };

      return layout;
  }

  loadUILayout(params) {
      return this.dataService.loadUILayout(params).then(result => result.data);
  }

  saveUILayout(params) {
      return this.dataService.saveUILayout(params).then(result => result.data);
  }


  static factory (dataService) {
    return new AuditResultService(dataService);
  }
}

AuditResultService.factory.$inject = ['dataService'];
export default AuditResultService;

			
