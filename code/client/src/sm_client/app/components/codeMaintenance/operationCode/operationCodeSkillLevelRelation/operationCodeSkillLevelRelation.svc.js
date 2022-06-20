// LINT_TAG 106FBA900359B0310BEFFF43BF51750C423372F86C6A58EE87C8ACCC59CDB077
'use strict';
import $log from 'hlog';

class OperationCodeSkillLevelRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationSkillRelationList(params) {
        return this.dataService.getOperationSkillRelationList(params).then(result => result.data);
    }

    saveOrUpdateOperationCodeData(params) {
        return this.dataService.saveOrUpdateOperationCodeData(params).then(result => result.data);
    }

    getParentAndChildBuList(params) {
        return this.dataService.getParentAndChildBuList(params).then (result => result.data);
    }

    getSkillRelationGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationToSkill.skillLevel',
                "caption":      lang.SKILL_LEVEL
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'skillDesc',
                "caption":      lang.DESCRIPTION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationToSkill.businessUnit',
                "caption":      lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new OperationCodeSkillLevelRelationService(dataService);
    }
}

OperationCodeSkillLevelRelationService.factory.$inject = [ 'dataService' ];
export default OperationCodeSkillLevelRelationService;

