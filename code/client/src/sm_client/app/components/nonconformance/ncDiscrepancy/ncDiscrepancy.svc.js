// LINT_TAG F462E8A4EBE56A6DFD1BB956872B35B5B0D8A7980CDC1673D29B4FA8485B2251
'use strict';

class ncDiscrepancyService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    verifyCorrectiveAction(request) {
        return this.dataService.verifyCorrectiveAction(request).then(result => result.data);
    }

    insertCaLinkedDocument(request) {
        return this.dataService.insertCaLinkedDocument(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    reassignNc(request) {
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    getNcSerialMaster(request) {
        return this.dataService.getNcSerialMaster(request).then(result => result.data);
    }

    getAllocatedBasedOnLetter(request) {
        return this.dataService.getAllocatedBasedOnLetter(request).then(result => result.data);
    }

    saveNcDiscrepancy(request) {
        return this.dataService.saveNcDiscrepancy(request).then(result => result.data);
    }

    getDefectCodesBasedOnProcCodeForNc(request) {
        return this.dataService.getDefectCodesBasedOnProcCodeForNc(request).then(result => result.data);
    }

    getDefectCodeBasedOnDefLocationForNc(request) {
        return this.dataService.getDefectCodeBasedOnDefLocationForNc(request).then(result => result.data);
    }

    saveNcSerialCreatePerLetterPerTracebility(request) {
        return this.dataService.saveNcSerialCreatePerLetterPerTracebility(request).then(result => result.data);
    }

    deleteNcSerialCreate(request) {
        return this.dataService.deleteNcSerialCreate(request).then(result => result.data);
    }

    validatePartNum(request) {
        return this.dataService.validatePartNum(request).then(result => result.data);
    }

    validateSerialAllotment(request) {
        return this.dataService.validateSerialAllotment(request).then(result => result.data);
    }

    processToNextNcStatus(request) {
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
    }

    getApprovalData(request) {
        return this.dataService.getApprovalData(request).then(result => result.data);
    }

    getNextStatusAssignTo(request) {
        return this.dataService.getNextStatusAssignTo(request).then(result => result.data);
    }

    checkModifyNcline(request) {
        return this.dataService.checkModifyNcline(request).then(result => result.data);
    }

    getNcCaCoLetter(request) {
        return this.dataService.getNcCaCoLetter(request).then(result => result.data);
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }
    getTaskPlanTemplate(request) {
        return this.dataService.getNcTaskPlanTemplate(request).then(result => result.data);
    }
    getNcTypeTaskPlanTemplates(request) {
        return this.dataService.getNcTypeTaskPlanTemplates(request).then(result => result.data);
    }

    getSerialAssignGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY,
                "dataType":  "number"
            },
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "caption":      lang.LOT_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "caption":      lang.HEAT_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "caption":      lang.DATE_CODE,
                "allowEditing": false
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE,
                "width":     110
            }

        ];
        return columns;
    }

    getAssignGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE,
                "width":     110
            }
        ];
        return columns;
    }

    getStandardDispoGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'standardDispMtsn',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'attachmentGrp',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'standardDispMtsn',
                "visible":   false
            }

        ];
        return columns;
    }

    getLoginIdGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    getLlBomGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llPnRev',
                "caption":   lang.DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.REFERENCE_NUMBER
            }
        ];
        return columns;
    }
    getTaskPlanGridTemplateUpperColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'taskSquence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    // getStandardText(request){
    //     return this.dataService.getStandardText(request).then(result => result.data);
    // }

    // getStandardTextGridColumns(lang) {
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'messagenum',
    //             caption: lang.STANDARD_TEXT_CODE
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'businessUnit',
    //             caption: lang.BUSINESS_UNIT
    //         }
    //     ];
    //     return columns;
    // }

    getSavedCustomElementDataForNc ( request ) {
        return this.dataService.getSavedCustomElementDataForNc( request ).then( result => result.data );
    }

    saveCustomElementDataForNc ( request ) {
        return this.dataService.saveCustomElementDataForNc( request ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getNcPopup75Data(params) {
        return this.dataService.getNcPopup75Data( params ).then( result => result.data );
    }

    saveUpdateNcPopup75DetailData(params) {
        return this.dataService.saveUpdateNcPopup75DetailData( params ).then( result => result.data );
    }

    getStandardDispositionList(params) {
        return this.dataService.getStandardDispositionList( params ).then( result => result.data );
    }

    getInactiveDefectCode(request) {
        return this.dataService.getInactiveDefectCode(request).then(result => result.data);
    }

    static factory(dataService) {
        return new ncDiscrepancyService(dataService);
    }
    saveNcTaskPlans(request, hideLoadPanel) {
        return this.dataService.saveNcTaskPlans(request, hideLoadPanel).then(result => {
            for (let i = 0; i < result.data.ncTaskPlans.length; i++) {
                let taskPlan =  result.data.ncTaskPlans[i];
                //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                // taskPlan.taskCompleteBool = (taskPlan.taskComplete == 'T' ? true : false);
                // taskPlan.taskCompleteOriginal = taskPlan.taskComplete;
                taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType, request);

                // taskPlan.inspectCompleteBool = (taskPlan.inspectComplete == 'T' ? true : false);
                // taskPlan.inspectCompleteOriginal = taskPlan.inspectComplete;
                taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType, request);
            }
            return result.data;
        });
    }
    isTaskCompleteEditable(taskPlanType, request) {
        if ( (request.ncStatus.toLowerCase() == 'wpd' || request.ncStatus.toLowerCase() == 'wd' || request.ncStatus.toLowerCase() == 'wca' || request.ncStatus.toLowerCase() == 'wcl') ) {//&& request.ncPwadmin.allowMarkTaskComplete == 'T') {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }
    isInspectionCompleteEditable(taskCode) {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
                case 'a':
                    return false;
                case 'i':
                    return true;
                case 'b':
                    return true;
                default:
                    $log.error('isInspectionCompleteEditable - invalid case: ', taskCode);
                    return false;
            }
        } else {
            return false;
        }
    }
}

ncDiscrepancyService.factory.$inject = [ 'dataService' ];
export default ncDiscrepancyService;
