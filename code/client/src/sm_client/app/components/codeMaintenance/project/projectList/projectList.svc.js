// LINT_TAG CBF8B69547DB36BCE448E40E814DFE6330FBBB720ED4BCC28A1031012C0CB5BB
'use strict';

class ProjectListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'projectDesc',
                caption: lang.PROJECT_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY_RATING
            },
            {
                alignment: 'center',
                dataField: 'contractType',
                caption: lang.CONTRACT_TYPE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'useProjMrbAppr',
                caption: lang.USE_PROJECT_TO_NCR_OR_PLAN_RELATION_FOR_APPROVING_THIS_PROJECT,
                calculateCellValue: (data) => {
                    if(data.useProjMrbAppr == 'T' || data.useProjMrbAppr == 'F') return data.useProjMrbAppr;
                    return data.useProjMrbAppr ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'appliesToFracas',
                caption: lang.APPLIES_TO_FRACAS,
                calculateCellValue: (data) => {
                    if(data.appliesToFracas == 'T' || data.appliesToFracas == 'F') return data.appliesToFracas;
                    return data.appliesToFracas ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORGANIZATION
            },
            {
                alignment: 'center',
                dataField: 'hostLastImportDate',
                caption: lang.HOST_LAST_IMPORT_DATE,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.hostLastImportDate) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'hostMrpType',
                caption: lang.HOST_MRP_TYPE
            },

        ]
        return columns;
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory(dataService) {
        return new ProjectListService(dataService);
    }
}

ProjectListService.factory.$inject = ['dataService'];
export default ProjectListService;
