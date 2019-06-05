// LINT_TAG 57680776E2B3DF41B8FA6BBC33C7C7315E3C0F3D01F8128989FA39F606DDC6C7
'use strict';

class loginIdProjectAccessService {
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
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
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
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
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

    getLoginIdProjectAccess(params) {
        return this.dataService
            .getLoginIdProjectAccess(params)
            .then(result => result.data);
    }

    getLoginIdProjectAccessAuditTrail(params) {
        return this.dataService
            .getLoginIdProjectAccessAuditTrail(params)
            .then(result => result.data);
    }

    getLoginIdProjectAccessAllBusinessUnits(params) {
        return this.dataService
            .getLoginIdProjectAccessAllBusinessUnits(params)
            .then(result => result.data);
    }

    addProjectAccess(newProjectAccessList) {
        const promises = newProjectAccessList.map(projectAccess => {
            return this.dataService.addLoginIdProjectAccess({
                "loginId":      projectAccess.loginId,
                "businessUnit": projectAccess.businessUnit,
                "project":      projectAccess.project
            });
        });

        return Promise.all(promises);
    }

    deleteProjectAccess(deletedProjectAccessList) {
        const promises = deletedProjectAccessList.map(projectAccess => {
            return this.dataService.deleteLoginIdProjectAccess({
                "gProjectIdRelPk": projectAccess.gProjectIdRelPk
            });
        });

        return Promise.all(promises);
    }

    // allowOrDenyProjects(params) {
    //     return this.dataService.allowOrDenyProjects(params);
    // }

    static factory ( dataService ) {
        return new loginIdProjectAccessService( dataService );
    }
}

loginIdProjectAccessService.factory.$inject = [ 'dataService' ];
export default loginIdProjectAccessService;
