'use strict';
import $log from 'hlog';

class ncListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // TODO Remove
    getNcListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            suppliers: userData.suppliers,
            businessUnit: userData.businessUnit,
            securityGroups: userData.securityGroups,
        }
        return this.dataService.getNcList(request).then(result => result.data);
    }

    getNcTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            businessUnit: userData.businessUnit,
            modLinkFrom: 'NC'
        }
        return this.dataService.getNcTypeList(request).then(result => result.data);
    }


     getNcData(data) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            loginId: userData.loginId,
            businessUnit: userData.businessUnit,
            ncsn: data.ncsn,
            ncnumber: data.ncNumber,
            securityGroups: userData.securityGroups,
            siteCode: userData.restrictSupplierSite,
            supplierNumber: userData.restrictSupplier,
            isNcViewOnly: data.isNcViewOnly
        }
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getNcTypeListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'typeCode',
                caption: lang.NC_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.NC_TYPE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeSrClass',
                caption: lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory(dataService, $compile, $scope) {
        return new ncListService(dataService, $compile, $scope);
    }
}

ncListService.factory.$inject = ['dataService'];
export default ncListService;
