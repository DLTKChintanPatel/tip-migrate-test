// LINT_TAG 4AFFD64D0475D03FDE4E4E767FB7224B0FB9D827F864F838551B5A00126FB1F7
'use strict';

class tmSkillLevelTrainingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSkillTrainingGridData(request){
        return this.dataService.getSkillTrainingGridData(request).then(result => result.data);
    }

    getApplicableColumnList(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'appProcedure',
                caption: lang.APPLICABLE_PROCEDURES
            }
        ];
        return columns;
    }

    getPreqSkillGridColumnsList(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'prereqSkill',
                caption: lang.SKILL_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'skillLevelDesc',
                caption: lang.SKILL_LEVEL_DESC,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false
            },

        ];
        return columns;
    }

    getCourseTempGridColumnsList(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'courseId',
                caption: lang.COURSE_ID
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false
            },

        ];
        return columns;
    }

    static factory ( dataService ) {
        return new tmSkillLevelTrainingService( dataService );
    }
}

tmSkillLevelTrainingService.factory.$inject = [ 'dataService' ];
export default tmSkillLevelTrainingService;
