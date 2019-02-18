// LINT_TAG 4FDC2AEF0B6AE948C38B366616097F658496A3914ED652C09C9B8CE2E6DB3B10
'use strict';

class tmPersonnelToSkillRelationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    queryPersonnelToSkillRel(request){
        return this.dataService.queryPersonnelToSkillRel(request).then(result => result.data);
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'personnelId',
                caption: lang.PERSONNEL_ID
            },
            {
                alignment: 'center',
                dataField: 'firstname',
                caption: lang.FIRST_NAME,
            },
            {
                alignment: 'center',
                dataField: 'lastname',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'inspStampId',
                caption: lang.INSPECTION_STAMP
            },
            {
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new tmPersonnelToSkillRelationListService( dataService );
    }
}

tmPersonnelToSkillRelationListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelToSkillRelationListService;
