// LINT_TAG 762707E036B9154263F446114700C786E759F8F00052F6173AAB9DE0C3A3A858
'use strict';

class TmJobToSkillRelationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL,
                cssClass: 'uppercase'
            },
            {
                alignment: 'center',
                allowEditing: false,
                dataField: 'skillDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                allowEditing: false,
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                allowEditing: false,
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.updateSaveTmJobCodeToSkillRelation(params).then(result => result.data);
    }

    getTmJobCodeToSkillRelationList(params) {
        return this.dataService.getTmJobCodeToSkillRelationList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TmJobToSkillRelationService(dataService);
    }
}

TmJobToSkillRelationService.factory.$inject = ['dataService'];
export default TmJobToSkillRelationService;
