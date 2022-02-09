// LINT_TAG 86B1EC65BC2AD598802A4F7BA889F7738F1D0F1FEAB8ACB97D1F5C835E5A8F2E
'use strict';

class loginIdProgramCodeAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'project',
                "caption":      lang.PROJECT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'contract',
                "caption":      lang.CONTRACT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'priorityRating',
                "caption":      lang.PRIORITY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "dataType":     'datetime'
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
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.PRIORITY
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
                "dataField": 'projectAccess',
                "caption":   lang.PROJECT_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY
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
        const promises = newProgramCodeAccessList.map(programCodeAccess => {
            return this.dataService.addLoginIdProgramCodeAccess({
                "loginId":      programCodeAccess.loginId,
                "businessUnit": programCodeAccess.businessUnit,
                "project":      programCodeAccess.project
            });
        });

        return Promise.all(promises);
    }

    deleteLoginIdProgramCodeAccess(deletedProgramCodeAccessList) {
        const promises = deletedProgramCodeAccessList.map(programCodeAccess => {
            return this.dataService.deleteLoginIdProgramCodeAccess({
                "gProjectIdRelPk": programCodeAccess.gProjectIdRelPk
            });
        });

        return Promise.all(promises);
    }

    // allowOrDenyProjects(params) {
    //     return this.dataService.allowOrDenyProjects(params);
    // }

    static factory ( dataService ) {
        return new loginIdProgramCodeAccessService( dataService );
    }
}

loginIdProgramCodeAccessService.factory.$inject = [ 'dataService' ];
export default loginIdProgramCodeAccessService;
