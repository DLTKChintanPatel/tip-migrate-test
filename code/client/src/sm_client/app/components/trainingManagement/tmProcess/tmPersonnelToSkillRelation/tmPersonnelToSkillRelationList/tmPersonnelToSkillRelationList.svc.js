// LINT_TAG 3C9D528F50E36EB587748D62722B5835FC0B8D5E8E88225267B4939E33C871D1
'use strict';

class tmPersonnelToSkillRelationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    queryPersonnelToSkillRel(request) {
        return this.dataService.queryPersonnelToSkillRel(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "dataType":  'string',
                "caption":   lang.PERSONNEL_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "dataType":  'string',
                "caption":   lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "dataType":  'string',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "dataType":  'string',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "dataType":  'string',
                "caption":   lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "dataType":  'string',
                "caption":   lang.SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    // getListGridColumns(lang){
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'loginId',
    //             caption: lang.LOGIN_ID
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'personnelId',
    //             caption: lang.PERSONNEL_ID
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'firstname',
    //             caption: lang.FIRST_NAME,
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'lastname',
    //             caption: lang.LAST_NAME
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'deptNum',
    //             caption: lang.DEPARTMENT_NUMBER
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'inspStampId',
    //             caption: lang.INSPECTION_STAMP
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'supervisor',
    //             caption: lang.SUPERVISOR
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'businessUnit',
    //             caption: lang.BUSINESS_UNIT
    //         }
    //     ];
    //     return columns;
    // }

    static factory ( dataService ) {
        return new tmPersonnelToSkillRelationListService( dataService );
    }
}

tmPersonnelToSkillRelationListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelToSkillRelationListService;
