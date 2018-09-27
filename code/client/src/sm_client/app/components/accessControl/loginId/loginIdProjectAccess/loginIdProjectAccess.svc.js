// LINT_TAG AAEDEDDD26D966E0FEAD68C310E2BC79AE2661DA4DAB08C73F66CF9CF9668664
'use strict';

class loginIdProjectAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                calculateCellValue: data => this.dateToFrmtDate(data.dateModified)
            }
        ];
        return columns;
    }

    getHistoryGridColumns(lang) {
        const columns = [
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                calculateCellValue: data => this.dateToFrmtDate(data.dateModified)
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'recordStatus',
                caption: lang.RECORD_STATUS
            }
        ];

        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        const columns = [
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'projectAccess',
                caption: lang.PROJECT_ACCESS
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY
            }
        ];

        return columns;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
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
                loginId: projectAccess.loginId,
                businessUnit: projectAccess.businessUnit,
                project: projectAccess.project
            });
        });

        return Promise.all(promises);
    }

    deleteProjectAccess(deletedProjectAccessList) {
        const promises = deletedProjectAccessList.map(projectAccess => {
            return this.dataService.deleteLoginIdProjectAccess({
                gProjectIdRelPk: projectAccess.gProjectIdRelPk
            });
        });

        return Promise.all(promises);
    }

    allowOrDenyProjects(params) {
        return this.dataService.allowOrDenyProjects(params);
    }

    static factory ( dataService ) {
        return new loginIdProjectAccessService( dataService );
    }
}

loginIdProjectAccessService.factory.$inject = [ 'dataService' ];
export default loginIdProjectAccessService;
