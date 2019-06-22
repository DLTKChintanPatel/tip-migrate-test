// LINT_TAG 79106C8F835148BB54756DBB155849DA11E1A5998793FC13C31356811ECA5F95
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
                dataField: 'courseDesc',
                caption: lang.DESCRIPTION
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
