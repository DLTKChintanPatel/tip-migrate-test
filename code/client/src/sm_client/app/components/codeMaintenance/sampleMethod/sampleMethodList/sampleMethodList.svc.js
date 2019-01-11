// LINT_TAG AB97B2C24CAB72B654C91A522FD08B31872DFACCA24A4949175DC79CAF9E020C
'use strict';

class SampleMethodListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'planCode',
                caption: lang.SAMPLE_METHOD
            },
            {
                alignment: 'center',
                dataField: 'planName',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'planOrder',
                caption: lang.DISPLAY_ORDER
            },
            {
                alignment: 'center',
                dataField: 'samplForRiTrace',
                caption: lang.APPLIES_TO_RI,
                calculateCellValue: (data) => {
                    if(data.samplForRiTrace == 'T' || data.samplForRiTrace == 'F') return data.samplForRiTrace;
                    return data.samplForRiTrace ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'samplForIpTrace',
                caption: lang.APPLIES_TO_IP,
                calculateCellValue: (data) => {
                    if(data.samplForIpTrace == 'T' || data.samplForIpTrace == 'F') return data.samplForIpTrace;
                    return data.samplForIpTrace ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },

        ]
        return columns;
    }

    getSampleMethod(params) {
        return new Promise((resolve, reject) => {
            resolve({
                sampleMethodList: [{
                        planCode: 'A',
                        tipDefault: 'T',
                        samplForRiTrace: 'T',
                        samplForIpTrace: 'F',
                        businessUnit: 'ORA',
                        dateRevised: '1/1/1',
                        revisedBy: 'shakil'
                    }
                ]
            })
        });
        
        // return this.dataService.getSampleMethodListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SampleMethodListService(dataService);
    }
}

SampleMethodListService.factory.$inject = ['dataService'];
export default SampleMethodListService;
