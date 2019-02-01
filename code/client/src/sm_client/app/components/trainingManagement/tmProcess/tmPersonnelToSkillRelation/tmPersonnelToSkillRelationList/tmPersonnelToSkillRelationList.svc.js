// LINT_TAG 89B98EF503521F99B342FBE6991D75A0E9E677C19E37EC85098447A9564A5A66
'use strict';

class tmPersonnelToSkillRelationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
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
