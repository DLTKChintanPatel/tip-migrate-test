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

  getMemoText(request) {
    return this.dataService.getAmMemoText(request).then(result => result.data);
  }

  getAuditIdentificationData(request) {
    return this.dataService.getAuditIdentificationData(request).then(result => result.data);
  }

  saveCriteriaRow(request, hideLoadPanel) {
    return this.dataService.saveAuditCriteriaRow(request, hideLoadPanel).then(result => result.data);
  }
  
  saveAuditRecord(request) {
    return this.dataService.saveAuditRecord(request).then(result => result.data);
  }

  saveAuditRecordAndCleanup(request, cleanup) {
    return this.dataService.saveAuditRecord(request, cleanup);
  }

  reassignAudit(request) {
    return this.dataService.reassignAudit(request).then(result => result.data);
  }

  unlockAudit(request) {
    return this.dataService.unlockAudit(request).then(result => result.data);
  }

  createLinkedCA(request){
    return this.dataService.createLinkedCA(request).then(result => result.data);
  }

  getCaTypesListForCaGeneration(request) {
    return this.dataService.getCaTypesListForCaGeneration(request).then(result => result.data);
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

  getAuditToCaListGridColumns(lang){
    let columns = [
        {            
            alignment: 'center',
            dataField: 'canumber',
            caption: lang.CA_NUMBER
        }, 
        {
            alignment: 'center',
            dataField: 'caStatus',
            caption: lang.CA_STATUS
        }
    ];
    return columns;
  }

  static factory (dataService) {
    return new AuditResultService(dataService);
  }
}

AuditResultService.factory.$inject = ['dataService'];
export default AuditResultService;

			
