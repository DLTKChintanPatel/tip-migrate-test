'use strict';
import $log from 'hlog';

class smPartCertificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMPartCertificationData(params) {
        return this.dataService.getSMPartCertification(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDescription',
                caption: lang.PART_NUMBER_DESCRIPTION

            },
            {
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MFG_PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'certified',
                caption: lang.CERTIFIED
            },
            {
                alignment: 'center',
                dataField: 'pnCertRevCode',
                caption: lang.CERT_REV_CODE
            },
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'changeDate',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORGANIZATION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smPartCertificationService(dataService);
    }
}

smPartCertificationService.factory.$inject = ['dataService'];
export default smPartCertificationService;
