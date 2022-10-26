// LINT_TAG A1A1FBE1D02979602C95F3CDB1F28062D09BBB866E7A9416FE7CC08C897F86F5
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
            },
            {
                "alignment":    'center',
                "dataField":    'gOperationToSkill.origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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

