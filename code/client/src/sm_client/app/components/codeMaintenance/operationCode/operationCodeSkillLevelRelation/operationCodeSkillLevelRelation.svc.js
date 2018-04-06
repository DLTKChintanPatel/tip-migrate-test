'use strict';
import $log from 'hlog';

class OperationCodeSkillLevelRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationSkillLevelList(params){
        return this.dataService.getOperationSkillRelationList(params).then(result => result.data);
    }
    
    getSkillRelationGridColumns() {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationToSkill.operationCode',
                caption: 'Capability Code'
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'description',
                caption: 'Description'
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationToSkill.BusinessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new OperationCodeQueryService(dataService);
    }
}

OperationCodeSkillLevelRelationService.factory.$inject = ['dataService'];
export default OperationCodeSkillLevelRelationService;

			