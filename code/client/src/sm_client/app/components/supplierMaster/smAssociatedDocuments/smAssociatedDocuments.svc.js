'use strict';
import $log from 'hlog';

class smAssociatedDocumentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            supplier: userData.restrictSupplier,
            businessUnit: userData.businessUnit,
            securityGroups: userData.securityGroups
        }
     //   return this.dataService.getSMList(request).then(result => result.data);
    }

    getSmData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            supplierNumber: userData.restrictSupplier,
            siteCode: data.siteCode,
            businessUnit: userData.businessUnit,
            smsn: data.smsn,
            typeRev: data.typeRev,
            smType : data.smType
        }
        return this.dataService.getSmRecord(request).then(result => result.data);
    }

    getListGridColumns(lang){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'documentIdentifier',
                caption: lang.DM_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'filename',
                caption: lang.DOCUMENT
            }, 
            {
                alignment: 'center',
                dataField: 'docTitle',
                caption: lang.TITLE
            }, 
            {
                alignment: 'center',
                dataField: 'documentRevision',
                caption: lang.DOC_REVISION
            }, 
            {
                alignment: 'center',
                dataField: 'dmStatus',
                caption: lang.DM_STATUS
            },
            {            
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.DM_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.CATEGORY
            },
            {            
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.DEPARTMENT
            },
            {            
                alignment: 'center',
                dataField: 'docAuthor',
                caption: lang.AUTHOR
            }, 
            {
                alignment: 'center',
                dataField: 'owner',
                caption: lang.OWNER
            }, 
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.DATE_REVISED
            }
        ];
        return columns;
    }

      static factory(dataService) {
        return new smAssociatedDocumentsService(dataService);
    }
}

smAssociatedDocumentsService.factory.$inject = ['dataService'];
export default smAssociatedDocumentsService;
