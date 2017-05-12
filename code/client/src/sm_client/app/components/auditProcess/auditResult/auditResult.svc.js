'use strict';
import $log from 'hlog';

class AuditResultService
{
  constructor (dataService) {
      this.dataService = dataService;
  }

  getAuditResultGridColumns(){
      let columns = [
                {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Criteria Code'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Description'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Pass or Fail'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'CA Required'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Criteria Status'
                }, {
                    alignment: 'center',
                    dataField: '',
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

			
