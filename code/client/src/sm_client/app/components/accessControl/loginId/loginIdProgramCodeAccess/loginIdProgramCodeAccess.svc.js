// LINT_TAG 3C78D7373DDEC8222A8A3DB97DF93DECB2D4B4CFCDFB531241CBD74C90A02E9E
'use strict';

class loginIdProgramCodeAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang.APPLIES_TO_FRACAS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useAutogenTraceInRi',
                "caption":            lang.AUTO_GENERATED_TRACE_CODES_WILL_BE_APPLIED_TO_RECEIVERS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAutogenTraceInRi == 'T' || data.useAutogenTraceInRi == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useProgramMrbAppr',
                "caption":            lang.USE_PROGRAM_TO_NCR_OR_PLAN_RELATION_FOR_APPROVING_THIS_PROGRAM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    getHistoryGridColumns(lang) {
        let self = this;
        const columns = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'datetime',
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];

        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        const columns = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'programCodeAccess',
                "caption":   lang.PROGRAM_CODE_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            }
        ];

        return columns;
    }

    getLoginIdProgramCodeAccess(params) {
        return this.dataService
            .getLoginIdProgramCodeAccess(params)
            .then(result => result.data);
    }

    getLoginIdProgramCodeAccessAuditTrail(params) {
        return this.dataService
            .getLoginIdProgramCodeAccessAuditTrail(params)
            .then(result => result.data);
    }

    getLoginIdProgramCodeAccessAllBusinessUnits(params) {
        return this.dataService
            .getLoginIdProgramCodeAccessAllBusinessUnits(params)
            .then(result => result.data);
    }

    addLoginIdProgramCodeAccess(newProgramCodeAccessList) {
        let promises = newProgramCodeAccessList.map(programCodeAccess => {
            return this.dataService.addLoginIdProgramCodeAccess({
                "loginId":     programCodeAccess.loginId,
                "programCode": programCodeAccess.programCode
            });
        });

        return Promise.all(promises);
    }

    deleteLoginIdProgramCodeAccess(deletedProgramCodeAccessList) {
        let promises = deletedProgramCodeAccessList.map(programCodeAccess => {
            return this.dataService.deleteLoginIdProgramCodeAccess({
                "gProgramCodeRelPk": programCodeAccess.gProgramCodeRelPk,
            });
        });

        return Promise.all(promises);
    }
    static factory ( dataService ) {
        return new loginIdProgramCodeAccessService( dataService );
    }
}

loginIdProgramCodeAccessService.factory.$inject = [ 'dataService' ];
export default loginIdProgramCodeAccessService;
