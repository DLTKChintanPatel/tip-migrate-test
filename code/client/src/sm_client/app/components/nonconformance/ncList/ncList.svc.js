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

    getListGridColumns(lang){
         let columns = [
            {
                alignment: 'center',
                dataField: 'ncSupplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'ncNumber',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncType',
                caption: lang.TYPE
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'ncPartNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncDateCreated',
                caption: lang.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'ncDateClosed',
                caption: lang.NC_DATE_CLOSED
            },
            {
                alignment: 'center',
                dataField: 'ncSummary',
                caption: lang.NC_SUMMARY
            },
            {
                alignment: 'center',
                dataField: 'ncPo',
                caption: lang.NC_PO
            },
            {
                alignment: 'center',
                dataField: 'ncLn',
                caption: lang.NC_PO_LN
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUM
            },

            {
                alignment: 'center',
                dataField: 'dateCheckedOut',
                caption: lang.DATE_CHECKED_OUT,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'checkedOutBy',
                caption: lang.CHECKED_OUT_BY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'dateCheckedIn',
                caption: lang.DATE_CHECKED_IN,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'checkedInBy',
                caption: lang.CHECKED_IN_BY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'dateReleased',
                caption: lang.DATE_RELEASED,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'releasedBy',
                caption: lang.RELEASED_BY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'checkedStatus',
                caption: lang.PHYSICAL_ACCOUNTABILITY_STATUS,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'physicalAccountability',
                caption: lang.PHYSICAL_ACCOUNTABILITY,
                visible: false,
            },
        ];
        return columns;
    }

    getNcTypeListGridColumns(lang){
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

    static factory(dataService) {
        return new ncListService(dataService);
    }
}

ncListService.factory.$inject = ['dataService'];
export default ncListService;
