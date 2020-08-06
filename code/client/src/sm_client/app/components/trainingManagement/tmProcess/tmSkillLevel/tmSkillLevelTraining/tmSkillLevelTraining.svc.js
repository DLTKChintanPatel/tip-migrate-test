// LINT_TAG 6AA9A5883B591070C8CD11424305F98105F69A6D977CB0D455CB21377F98ADF4
'use strict';

class tmSkillLevelTrainingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSkillTrainingGridData(request) {
        return this.dataService.getSkillTrainingGridData(request).then(result => result.data);
    }

    getApplicableColumnList(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'appProcedure',
                "dataType":  'string',
                "caption":   lang.APPLICABLE_PROCEDURES
            }
        ];
        return columns;
    }

    getPreqSkillGridColumnsList(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'prereqSkill',
                "dataType":  'string',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevelDesc',
                "dataType":     'string',
                "caption":      lang.SKILL_LEVEL_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },

        ];
        return columns;
    }

    getCourseTempGridColumnsList(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "dataType":  'string',
                "caption":   lang.COURSE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'courseDesc',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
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
