// LINT_TAG 982BAC45A99869716DBEFB1102763E6DCE2751A8A4D7239320D1B0C95DCB1B1B
'use strict';

class TmClassSchedulingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemoAudit( request ).then( result => result.data );
    }

    getClassAuditColumns(lang) {
        let columns = [
            // {
            //     "alignment": 'center',
            //     "dataField": 'trainingClassSn',
            //     "dataType":  'number',
            //     "caption":   lang.CLASS_ID
            // },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'trainingClassDesc',
                "dataType":  'string',
                "caption":   lang.CLASS_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "dataType":  'string',
                "caption":   lang.COURSE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "dataType":  'string',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'courseDurationType',
                "dataType":  'string',
                "caption":   lang.DURATION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'courseDuration',
                "dataType":  'number',
                "caption":   lang.DURATION_ONLY
            },
            {
                "alignment": 'center',
                "dataField": 'trainingMethod',
                "dataType":  'string',
                "caption":   lang.TRAINING_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'roomSetup',
                "dataType":  'string',
                "caption":   lang.ROOM_SETUP
            },
            {
                "alignment": 'center',
                "dataField": 'trainingLocation',
                "dataType":  'string',
                "caption":   lang.TRAINING_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'instructorId',
                "dataType":  'string',
                "caption":   lang.INSTRUCTOR_ID
            },
            {
                "alignment": 'center',
                "dataField": 'plannedStartDate',
                "dataType":  'date',
                "caption":   lang.PLANNED_START_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'plannedEndDate',
                "dataType":  'date',
                "caption":   lang.PLANNED_END_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'startTime',
                "dataType":  'string',
                "caption":   lang.START_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'endTime',
                "dataType":  'string',
                "caption":   lang.END_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'minAttendees',
                "dataType":  'number',
                "caption":   lang.MIN_ATTENDEES
            },
            {
                "alignment": 'center',
                "dataField": 'maxAttendees',
                "dataType":  'number',
                "caption":   lang.MAX_ATTENDEES
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'rstatus',
                "dataType":  'string',
                "caption":   lang.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment":          'center',
                "dataField":          'testingReq',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.testingReq == 'T' || data.testingReq == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.TESTING_REQUIRED
            },
            {
                "alignment":          'center',
                "dataField":          'certificateReq',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.certificateReq == 'T' || data.certificateReq == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.CERTIFICATE_REQUIRED
            },
            {
                "alignment":          'center',
                "dataField":          'gradeReq',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.gradeReq == 'T' || data.gradeReq == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.GRADE_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'gradeParams',
                "dataType":  'string',
                "caption":   lang.GRADE_PARAMETERS
            },
            {
                "alignment":          'center',
                "dataField":          'refresherCourseOnly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.refresherCourseOnly == 'T' || data.refresherCourseOnly == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.REFRESHER_COURSE_ONLY
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmClassSchedulingService( dataService );
    }
}

TmClassSchedulingService.factory.$inject = [ 'dataService' ];
export default TmClassSchedulingService;
