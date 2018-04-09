'use strict';
import $log from 'hlog';

class OperationCodeSkillLevelRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationSkillRelationList(params){
        return this.dataService.getOperationSkillRelationList(params).then(result => result.data);
    }
    
    getSkillRelationGridColumns(lang) {//fix after everything is working
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationToSkill.operationCode',
                caption: 'Operation Code'
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'operationDescription',
                caption: 'Description'
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationToSkill.businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new OperationCodeSkillLevelRelationService(dataService);
    }
}

OperationCodeSkillLevelRelationService.factory.$inject = ['dataService'];
export default OperationCodeSkillLevelRelationService;

			