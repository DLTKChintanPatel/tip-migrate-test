'use strict';
import $log from 'hlog';

class ipInspectInspectService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpFaiDetailList(request){
        return this.dataService.getIpFaiDetailList(request).then(result => result.data);
    }

    getIpMemoText(request){
        return this.dataService.getMemoText(request).then(result => result.data);
    }

    getAttachment(request){
        return this.dataService.getAttachment(request).then(result => result.data);
    }

    getIPInspectDTO(params) {
        return this.dataService.getIpInspectionDetails(params).then( data =>  data.data);
    }

    getMemoHistText(params){
        return this.dataService.getMemoHistText(params).then( data =>  data.data);
    }

    ipInsertCommonCriteria(params){
        return this.dataService.ipInsertCommonCriteria(params).then( data =>  data.data);
    }

    ipDeleteCriteria(params){
        return this.dataService.ipDeleteCriteria(params).then( data =>  data.data);
    }

    getIpInspectInspectionColumns(lang,ipType) {
        return [
            {
                alignment: "center",
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE,
                allowEditing: false,
            },
            {
                alignment: "center",
                dataField: 'critDesc',
                caption: lang.DESCRIPTION, 
                allowEditing: false,
            },
            {
                alignment: "center",
                dataField: 'critSN',
                caption: lang.SERIAL_NUMBER, 
                allowEditing: false,
            },
            {
                alignment: "center",
                dataField: 'piece',
                caption: lang.PIECE, 
                allowEditing: false,
            },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.VARIABLE_ACTUAL, 
            //     allowEditing: false,
            // },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.PASS_FAIL, 
            //     allowEditing: false,
            // },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.FAI_COMPLETE, 
            //     visible: ( ipType.activateFaiButton == 'T' && ipType.faiProcessType == 'A') ? true : false,
            //     allowEditing: false,
            // },
            {
                alignment: "center",
                dataField: 'sampleSize',
                caption: lang.SAMPLE_SIZE, 
                allowEditing: false,
            },
            {
                alignment: "center",
                dataField: 'specMin',
                caption: lang.MIN, 
                allowEditing: false,
            },
            {
                alignment: "center",
                dataField: 'target',
                caption: lang.TARGET_MAX, 
                allowEditing: false,
            },
            {
                alignment: "center",
                dataField: 'passQty',
                caption: lang.PASS_QUANTITY, 
            },
            {
                alignment: "center",
                dataField: 'failQty',
                caption: lang.FAIL_QUANTITY, 
            },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.CRITERIA_STATUS, 
            // },
            {
                id: 'defectCode',
                alignment: "center",
                dataField: 'defectCode',
                caption: lang.DEFECT_CODE, 
                visible: ( ipType.allowDefectCode == 'T') ? true : false,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.defectCode? options.data.defectCode : "";
                }
            },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.CAUSE_CODE,
            //     visible: ( ipType.allowCauseCode == 'T') ? true : false,
            // },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.DEFECT_LOCATION, 
            //     allowEditing: false,
            // },
            // {
            //     alignment: "center",
            //     dataField: '',
            //     caption: lang.CLASSIFICATION_CODE, 
            //     allowEditing: false,
            // },
            {
                alignment: "center",
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL, 
                allowEditing: false,
            },
        ];
    }

    getIpFaiColumns(lang) {
        return [
            {
                alignment: "center",
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: "center",
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: "center",
                dataField: 'supersededPartNumber',
                caption: lang.SUPERSEDED_BY_PART_NUMBER
            },
            {
                alignment: "center",
                dataField: 'supersededPartRevision',
                caption: lang.SUPERSEDED_BY_PART_REVISION
            },
            // {
            //     alignment: "center", //workOrder
            //     dataField: '',
            //     caption: lang.
            // },
            {
                alignment: "center", //Reactivate first article 
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            // {
            //     alignment: "center",//FactoryCode
            //     dataField: '',
            //     caption: lang.
            // },
            {
                alignment: "center",
                dataField: 'firstDate',
                caption: lang.DATE_OF_FIRST_ARTICLE_INSPECTION
            },
            // {
            //     alignment: "center",//REACTIVATE FIRST ARTICLE INSPECTION CHECK
            //     dataField: '',
            //     caption: lang.
            // },
            {
                alignment: "center",
                dataField: 'reasonForReactivation',
                caption: lang.REASON_FOR_REACTIVATE
            },
            {
                alignment: "center",
                dataField: 'revision',
                caption: lang.REVISION
            },
            {
                alignment: "center",
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: "center",
                dataField: 'partType',
                caption: lang.PART_TYPE
            },
            {
                alignment: "center",
                dataField: 'faiType',
                caption: lang.FAI_TYPE
            },
            {
                alignment: "center",
                dataField: 'reason',
                caption: lang.REASON_FOR_PARTIAL
            },
            {
                alignment: "center",
                dataField: 'serialNum',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: "center",
                dataField: 'reviewedBy',
                caption: lang.REVIEWED_BY
            },
            {
                alignment: "center",
                dataField: 'reviewDate',
                caption: lang.REVIEWED_DATE
            },
            // {
            //     alignment: "center", //FAI_SUPPLIER_CODE
            //     dataField: '',
            //     caption: lang.
            // },
            {
                alignment: "center",
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: "center",
                dataField: 'ipsn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: "center",
                dataField: 'faiComplete',
                caption: lang.FIRST_ARTICLE_INSPECTION_COMPLETE
            },
            {
                alignment: "center",
                dataField: 'completedBy',
                caption: lang.COMPLETED_BY
            },
            {
                alignment: "center",
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED
            },
            {
                alignment: "center",
                dataField: 'hardCopy',
                caption: lang.HARD_COPY_PRINTOUT_ON_FILE
            },
            {
                alignment: "center",
                dataField: 'designChange',
                caption: lang.DESIGN_CHANGE
            },
            {
                alignment: "center",
                dataField: 'configEffectiveDate',
                caption: lang.CONFIGURATION_EFFECTIVE_DATE
            },
            {
                alignment: "center",
                dataField: 'mfgSources',
                caption: lang.MANUFACTURING_SOURCES
            },
            {
                alignment: "center",
                dataField: 'mfgProcesses',
                caption: lang.MANUFACTURING_PROCESSES
            },
            {
                alignment: "center",
                dataField: 'mfgInspMethods',
                caption: lang.MANUFACTURING_INSPECTION_METHODS
            },
            {
                alignment: "center",
                dataField: 'mfgLocation',
                caption: lang.MANUFACTURING_LOCATION
            },
            {
                alignment: "center",
                dataField: 'toolingMaterials',
                caption: lang.TOOLING_MATERIALS
            },
            {
                alignment: "center",
                dataField: 'naturalManMadeEvent',
                caption: lang.NATURAL_MAN_MADE_EVENT
            },
            {
                alignment: "center",
                dataField: 'productionLapse',
                caption: lang.PRODUCTION_LAPSE
            },
            {
                alignment: "center",
                dataField: 'faiOther',
                caption: lang.OTHER
            },
            {
                alignment: "center",
                dataField: 'customerApprovalReq',
                caption: lang.CUSTOMER_APPROVAL_REQUIRED
            },
            {
                alignment: "center",
                dataField: 'customerEngEval',
                caption: lang.CUSTOMER_ENGINEERING_EVALUATION
            },
            {
                alignment: "center",
                dataField: 'customerOversightReq',
                caption: lang.CUSTOMER_OVERSIGHT_REQUIRED
            },
        ];
    }


    static factory(dataService) {
        return new ipInspectInspectService(dataService);
    }
}

ipInspectInspectService.factory.$inject = ['dataService'];
export default ipInspectInspectService;
