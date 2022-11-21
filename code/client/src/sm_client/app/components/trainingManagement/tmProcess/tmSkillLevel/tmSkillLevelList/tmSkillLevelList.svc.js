// LINT_TAG B4219F330B2901FF8543C6191158469EFF8F25F21045A39D1F37BAED0F0FECE3
'use strict';

class tmSkillLevelListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "dataType":  'string',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "dataType":  'string',
                "caption":   lang.SKILL_DESC
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            lang.APPLIES_TO_AM,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToAm == 'T' || data.appliesToAm == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToCa == 'T' || data.appliesToCa == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGt',
                "caption":            lang.APPLIES_TO_GT,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToGt == 'T' || data.appliesToGt == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToIp == 'T' || data.appliesToIp == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToNc == 'T' || data.appliesToNc == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRi',
                "caption":            lang.APPLIES_TO_RI,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToRi == 'T' || data.appliesToRi == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToSn == 'T' || data.appliesToSn == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTm',
                "caption":            lang.APPLIES_TO_TM,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToTm == 'T' || data.appliesToTm == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'skillSortCode',
                "dataType":  'string',
                "caption":   lang.SKILL_SORT_CODE,

            },
            {
                "alignment":          'center',
                "dataField":          'certificateReq',
                "caption":            lang.CERTIFICATE_REQ,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.certificateReq == 'T' || data.certificateReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'gradeParams',
                "dataType":  'string',
                "caption":   lang.GRADE_PARAMS
            },
            {
                "alignment":          'center',
                "dataField":          'gradeReq',
                "caption":            lang.GRADE_REQUIRED,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.gradeReq == 'T' || data.gradeReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'refreshReq',
                "caption":            lang.REFRESH_REQUIRED,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.refreshReq == 'T' || data.refreshReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'testingReq',
                "caption":            lang.TESTING_REQUIRED,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.testingReq == 'T' || data.testingReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "dataType":  'string',
                "caption":   lang.TRAINING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeCode',
                "dataType":  'string',
                "caption":   lang.TRAINING_TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "dataType":  'string',
                "caption":   lang.SKILL_CLASSIFICATION
            },
            {
                "alignment":          'center',
                "dataField":          'allowSupervisorOverride',
                "caption":            lang.ALLOW_SUPERVISOR_OVERRIDE,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.allowSupervisorOverride == 'T' || data.allowSupervisorOverride == true ) ? true : false;
                    return cellvalue;
                },
            }
        ];
        return columns;
    }

    // getListGridColumns(lang) {
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'skillLevel',
    //             caption: lang.SKILL_LEVEL
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'skillDesc',
    //             caption: lang.SKILL_DESC
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToAm',
    //             caption: lang.APPLIES_TO_AM,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToAm == 'T' || data.appliesToAm == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToCa',
    //             caption: lang.APPLIES_TO_CA,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToCa == 'T' || data.appliesToCa == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToGt',
    //             caption: lang.APPLIES_TO_GT,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToGt == 'T' || data.appliesToGt == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToIp',
    //             caption: lang.APPLIES_TO_IP,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToIp == 'T' || data.appliesToIp == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToNc',
    //             caption: lang.APPLIES_TO_NC,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToNc == 'T' || data.appliesToNc == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToRi',
    //             caption: lang.APPLIES_TO_RI,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToRi == 'T' || data.appliesToRi == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToSn',
    //             caption: lang.APPLIES_TO_SN,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToSn == 'T' || data.appliesToSn == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'appliesToTm',
    //             caption: lang.APPLIES_TO_TM,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.appliesToTm == 'T' || data.appliesToTm == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'skillSortCode',
    //             caption: lang.SKILL_SORT_CODE,

    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'certificateReq',
    //             caption: lang.CERTIFICATE_REQ,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.certificateReq == 'T' || data.certificateReq == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'gradeParams',
    //             caption: lang.GRADE_PARAMS
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'gradeReq',
    //             caption: lang.GRADE_REQUIRED,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.gradeReq == 'T' || data.gradeReq == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'refreshReq',
    //             caption: lang.REFRESH_REQUIRED
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'testingReq',
    //             caption: lang.TESTING_REQUIRED,
    //             dataType: "boolean",
    //             "calculateCellValue": function ( data ) {
    //                 let cellvalue = ( data.testingReq == 'T' || data.testingReq == true ) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'trainingType',
    //             caption: lang.TRAINING_TYPE
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'trainingTypeCode',
    //             caption: lang.TRAINING_TYPE_CODE
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'businessUnit',
    //             caption: lang.BUSINESS_UNIT
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'skillClass',
    //             caption: lang.SKILL_CLASSIFICATION
    //         }
    //     ];
    //     return columns;
    // }

    static factory ( dataService ) {
        return new tmSkillLevelListService( dataService );
    }
}

tmSkillLevelListService.factory.$inject = [ 'dataService' ];
export default tmSkillLevelListService;
