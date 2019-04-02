// LINT_TAG FAA0FBB5CFA4BBE97E966CAF250FC43C80FE1C36832B7EBF39555CF0DBF6C775
'use strict';

class tmSkillRelationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSkillLevelListByPersonnel(request){
        return this.dataService.getSkillLevelListByPersonnel(request).then(result => result.data);
    }

    saveUpdateDeletePersonnelToSkillRel(request){
        return this.dataService.saveUpdateDeletePersonnelToSkillRel(request).then(result => result.data);
    }

    getSkillToEmpTestList(request){
        return this.dataService.getSkillToEmpTestList(request).then(result => result.data);
    }

    getTmEmptToSkillHistoryList(request){
        return this.dataService.getTmEmptToSkillHistoryList(request).then(result => result.data);
    }

    getListGridColumns(lang , viewOnly){
        let columns = [
            {
                alignment: 'center',
                dataField: 'skillReq',
                caption: lang.SKILL_REQUIRED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.skillReq == "T" || data.skillReq == true)? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : "F") ;
                    this.defaultSetCellValue(rowData, newValue);
                },
                allowEditing: !viewOnly
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL,
                allowEditing: !viewOnly
            },
            {
                alignment: 'center',
                dataField: 'skillDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateSkillObtained',
                caption: lang.DATE_SKILL_OBTAINED,
                dataType: 'date',
                allowEditing: !viewOnly
            },
            {
                alignment: 'center',
                dataField: 'dateSkillExpires',
                caption: lang.DATE_SKILL_EXPIRES,
                dataType: 'date',
                allowEditing: !viewOnly
            },
            {
                alignment: 'center',
                dataField: 'dateExtended',
                caption: lang.DATE_EXTENDED,
                dataType: 'date',
                allowEditing: !viewOnly
            },
            {
                alignment: 'center',
                dataField: 'reasonModified',
                caption: lang.REASON_FOR_REVISION,
                allowEditing: !viewOnly
            },
            {            
                alignment: 'center',
                dataField: 'testScore',
                caption: lang.TEST_SCORE,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'dateTested',
                dataType : 'date',
                caption: lang.DATE_TESTED,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'testResult',
                caption: lang.TEST_RESULT,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'courseOfStudy',
                caption: lang.COURSE_OF_STUDY,
                allowEditing: !viewOnly
            },
            {            
                alignment: 'center',
                dataField: 'schoolName',
                caption: lang.INSTITUTION_NAME,
                allowEditing: !viewOnly
            },
            {            
                alignment: 'center',
                dataField: 'dateAttended',
                dataType : 'date',
                caption: lang.DATE_ATTENDED,
                allowEditing: !viewOnly
            },
            {            
                alignment: 'center',
                dataField: 'documentAchieved',
                caption: lang.DOCUMENT_ACHIEVED,
                allowEditing: !viewOnly
            },
            {            
                alignment: 'center',
                dataField: 'designationAchieved',
                caption: lang.DESIGNATION_ACHIEVED,
                allowEditing: !viewOnly
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
                dataType : 'date',
                caption: lang.DATE_MODIFIED,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.WHO_MODIFIED,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGNIAL_BUSINESS_UNIT,
                allowEditing: false
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false
            }
        ];
        return columns;
    }

    getTestResultListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'classId',
                caption: lang.CLASS_ID,
            },
            {
                alignment: 'center',
                dataField: 'courseId',
                caption: lang.COURSE_ID,
            },
            {
                alignment: 'center',
                dataField: 'courseDesc',
                caption: lang.COURSE_DESCRIPTION,

            },
            {
                alignment: 'center',
                dataField: 'instructorId',
                caption: lang.INSTRUCTOR_ID,

            },
            {
                alignment: 'center',
                dataField: 'testConsumed',
                caption: lang.TEST_CONSUMED,

            },
            {
                alignment: 'center',
                dataField: 'dateClassTaken',
                dataType : 'date',
                caption: lang.DATE_CLASS_TAKEN,

            },
            {            
                alignment: 'center',
                dataField: 'refresherCourseOnly',
                caption: lang.REFRESHER_COURSE_ONLY,
            },
            {            
                alignment: 'center',
                dataField: 'testScore',
                caption: lang.TEST_COURSE,
            },
            {            
                alignment: 'center',
                dataField: 'dateTested',
                dataType : 'date',
                caption: lang.DATE_TESTED,
            },
            {            
                alignment: 'center',
                dataField: 'testResults',
                caption: lang.TEST_RESULTS,

            },
            {            
                alignment: 'center',
                dataField: 'dateTestResultEntered',
                dataType : 'date',
                caption: lang.DATE_TEST_RESULT_ENTERED,

            },
            {            
                alignment: 'center',
                dataField: 'whoEnteredTestResult',
                caption: lang.ENTERED_BY,

            },
           
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new tmSkillRelationListService( dataService );
    }
}

tmSkillRelationListService.factory.$inject = [ 'dataService' ];
export default tmSkillRelationListService;
