// LINT_TAG 679CBF5F0C332C2B58C5727F01E0D819421211EF9E3EC38708954F01C4A0E75F
'use strict';
import $log from 'hlog';

class ncDispositionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveNcDisposition(request) {
        return this.dataService.saveNcDisposition(request).then(result => result.data);
    }

    reassignNc(request) {
        return this.dataService.reassignNc(request).then(result => result.data);
    }

    // getNcSerialMaster(request){
    //     return this.dataService.getNcSerialMaster(request).then(result => result.data);
    // }

    getAllocatedBasedOnLetter(request) {
        return this.dataService.getAllocatedBasedOnLetterForDisp(request).then(result => result.data);
    }

    performSplitTraceability(request) {
        return this.dataService.performSplitTraceability(request).then(result => result.data);
    }

    saveNcSerialDispPerLetterPerTracebility(request) {
        return this.dataService.saveNcSerialDispPerLetterPerTracebility(request).then(result => result.data);
    }

    deleteNcSerialDisp(request) {
        return this.dataService.deleteNcSerialDisp(request).then(result => result.data);
    }

    getTaskPlanTemplate(request) {
        return this.dataService.getNcTaskPlanTemplate(request).then(result => result.data);
    }
    getNcTypeTaskPlanTemplates(request) {
        return this.dataService.getNcTypeTaskPlanTemplates(request).then(result => result.data);
    }

    // validatePartNum(request){
    //     return this.dataService.validatePartNum(request).then(result => result.data);
    // }

    // validateSerialAllotment(request){
    //     return this.dataService.validateSerialAllotment(request).then(result => result.data);
    // }

    processToNextNcStatus(request) {
        return this.dataService.processToNextNcStatus(request).then(result => result.data);
    }

    getNcValidateDispositionCodes(request) {
        return this.dataService.getNcValidateDispositionCodes(request).then(result => result.data);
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

    getNcMutipleReceivers(params) {
        return this.dataService.getNcMutipleReceivers(params).then(result => result.data);
    }

    checkModifyNclineD(request) {
        return this.dataService.checkModifyNclineD(request).then(result => result.data);
    }

    getNcClsLetter(request) {
        return this.dataService.getNcClsLetter(request).then(result => result.data);
    }

    getStandardDispositionList(params) {
        return this.dataService.getStandardDispositionList( params ).then( result => result.data );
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
            },
            {
                "alignment": 'center',
                "dataField": 'ncTransactSn',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   '',
                "visible":   false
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
            // ,
            // {
            //     alignment: 'center',
            //     dataField: 'ncTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'ncsn',
            //     caption: '',
            //     visible: false
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'ncLetter',
            //     caption: '',
            //     visible: false
            // }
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
            // ,
            // {
            //     alignment: 'center',
            //     dataField: 'ncTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'ncsn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'ncLetter',
            //     caption: '',
            //     visible: false
            // }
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

    getStandardText(request) {
        return this.dataService.getStandardText(request).then(result => result.data);
    }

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

    // BEGIN FROM DISPOSITION MANAGER
    getDefectCodes(data) {
        return this.dataService.nonconformanceDefectCodes(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/DefectCodes';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }

    getDispositionCodes(data) {
        return this.dataService.nonconformanceDispositionCodes(data).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/DispositionCodes';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }

    getDispositionManagerData(data) {
        return this.dataService.getDispositionManagerData(data).then(result => {
            for (let i = 0; i < result.data.length; i++) {
                const dispositionManager = result.data[i];
                dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                dispositionManager.updateDateActionCompleted = false;
                dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                dispositionManager.updateDateInspected = false;
            }
            return result.data;
        });
    }

    getDispositionManagerAuditData(data) {
        return this.dataService.getDispositionManagerAuditData(data).then(result => {
            for (let i = 0; i < result.data.length; i++) {
                const dispositionManager = result.data[i];
                dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
            }
            return result.data;
        });
    }

    isActionCompleteEditable(taskCode) {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
                case 'a':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    $log.error('isActionCompleteEditable - invalid case: ', taskCode);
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

    insertDispositionManagerData(data) {
        $log.info('insertDispositionManagerData: data', data);
        return this.dataService.insertDispositionManagerData(data)
            .then(result => {
                for (let i = 0; i < result.data.length; i++) {
                    const dispositionManager = result.data[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                return result.data;
            });
    }

    saveDispositionManager(data, cleanup) {
        $log.info('saveDispositionManagerData: data', data);
        if (cleanup) {
            return this.dataService.saveDispositionManagerData(data, cleanup);
        } else {
            return this.dataService.saveDispositionManagerData(data).then(result => {
                for (let i = 0; i < result.data.dispositionManagerList.length; i++) {
                    const dispositionManager = result.data.dispositionManagerList[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                return result.data;
            });
        }
    }

    saveExistingNonConformance(data, cleanup) {
        if ( cleanup ) {
            return this.dataService.nonconformanceUpdate(data, cleanup);
        } else {
            return this.dataService.nonconformanceUpdate(data, cleanup).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Update';
        // return HTTP.get(this).put(url, data).then(result => result.data);
        }
    }

    insertDisposition(data) {
        $log.info('insertDisposition: data', data);
        return this.dataService.insertDisposition(data).then(result => result.data);
    }

    updateDispositionLine(data) {
        $log.info('updateDispositionLine: data', data);
        return this.dataService.updateDispositionLine(data).then(result => {
            for (let i = 0; i < result.data.length; i++) {
                const dispositionManager = result.data[i];
                dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                dispositionManager.updateDateActionCompleted = false;
                dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                dispositionManager.updateDateInspected = false;
            }
            return result.data;
        });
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

    getNcDispositionManagerColumns (lang) {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.LETTER_LINE,
                "dataField":    'ncLine'
            }, {
                "alignment":    'center',
                "dataField":    'actionCompleteBool',
                "caption":      lang.ACTION_COMPLETE,
                "allowEditing": true,
                "width":        65,
                "dataType":     'boolean'
            }, {
                "alignment":    'center',
                "dataField":    'inspectionCompleteBool',
                "caption":      lang.INSPECTION_COMPLETE,
                "allowEditing": true,
                "width":        65,
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.COMPLETED_BY,
                "dataField":    'actionCompletedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_COMPLETED,
                "dataField":    'dateActionCompleted'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.INSPECTED_BY,
                "dataField":    'inspectedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_INSPECTED,
                "dataField":    'dateInspected'
            }
        ];
    }

    getNcDispositionManagerAuditColumns (lang) {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.REVISION,
                "dataField":    'revision'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.DISPOSITION_CODE,
                "dataField":    'disposition'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.LETTER_LINE,
                "dataField":    'ncLine'
            }, {
                "alignment":    'center',
                "dataField":    'actionCompleteBool',
                "caption":      lang.ACTION_COMPLETE,
                "allowEditing": false,
                "width":        65,
                "dataType":     'boolean'
            }, {
                "alignment":    'center',
                "dataField":    'inspectionCompleteBool',
                "caption":      lang.INSPECTION_COMPLETE,
                "allowEditing": false,
                "width":        65,
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.COMPLETED_BY,
                "dataField":    'actionCompletedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_COMPLETED,
                "dataField":    'dateActionCompleted'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.INSPECTED_BY,
                "dataField":    'inspectedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_INSPECTED,
                "dataField":    'dateInspected'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "dataField":    'whoModified'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_MODIFIED,
                "dataField":    'dateModified'
            }
        ];
    }

    // END FROM DISPOSITION MANAGER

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

    static factory(dataService) {
        return new ncDispositionService(dataService);
    }
}

ncDispositionService.factory.$inject = [ 'dataService' ];
export default ncDispositionService;
