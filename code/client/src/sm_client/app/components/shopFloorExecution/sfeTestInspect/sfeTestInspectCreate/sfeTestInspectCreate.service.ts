import { Injectable } from '@angular/core';
import { StateParams } from '@uirouter/core';
import angular from 'angular';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ComponentRefDesFromBOMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/componentRefDesFromBOMRequestDTO.model';
import { ComponentPartFromBOMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/componentPartFromBOMRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { SerialReworkRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serialReworkRequestDTO.model';
import { SerialReworkRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serialReworkRequestDTO.model';
import { SerialReworkRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serialReworkRequestDTO.model';
import { OpenNcSnListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/openNcSnListRequestDTO.model';
import { SupplierFromReceiverRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierFromReceiverRequestDTO.model';
import { SupplierSiteCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model';
import { TestInspectCreateSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectCreateSetupRequestDTO.model';
import { WorkOrderSnOperationsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderSnOperationsListRequestDTO.model';
import { TestInspectValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectValidationRequestDTO.model';
import { TestInspectSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectSaveRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution.domain';
import { SfeTestInspCreateSetup, ShopFloorWorkOrderStep } from '../../shopFloorExecution.types';
import lodash from 'lodash';


@Injectable({
    providedIn: "root"
})
export class SfeTestInspectCreateService {
    constructor(private angularDataService: AngularDataService) {}

    getTestInspectCreateSetup(domain: ShopFloorExecutionDomain, entryStateParams: StateParams, parms: TestInspectCreateSetupRequestDTO) {
        return new Promise(resolve => {
            let data = domain.getData();
            if (data && data.gWorkOrders) {
                data.ncsn = entryStateParams ? entryStateParams.ncsn : '';
                resolve(data);
            } else {
                firstValueFrom(this.angularDataService.getTestInspectCreateSetup(parms)).then(result => {
                    let tempResponseData: SfeTestInspCreateSetup = lodash.cloneDeep(result);
                    tempResponseData.selectedSerials = this.angularDataService.getUser().getUserData().serials;  //initial all serial numbers as selected
                    tempResponseData.isSerialized = this.angularDataService.getUser().getIsSerialized();
                    tempResponseData.orderNum = this.angularDataService.getUser().getUserData().orderNum;
                    tempResponseData.partNumber = tempResponseData.gWorkOrders.partNumber;
                    tempResponseData.isPass = true;
                    tempResponseData.isSingleOrMultipleDefect = 'single';
                    tempResponseData.resultAttachmentGrp = 0;
                    tempResponseData.resultRemarks = '';
                    tempResponseData.component = [];
                    tempResponseData.componentDetails = null;
                    tempResponseData.failureSn = 0;
                    tempResponseData.failureGrouping = 0;
                    tempResponseData.failureParent = 0;
                    tempResponseData.isFailChain = false;
                    tempResponseData.isMultipleDefectFC = false;
                    tempResponseData.multipleDefectFailureParentSN = 0;
                    tempResponseData.multipleDefectFCList = null;
                    tempResponseData.defectFCChildNum = 0;
                    tempResponseData.inspPartRevision = null;
                    tempResponseData.toolUsageData = [];
                    let blankItem = { "defectCode": null, "defLongDesc": null };
                    let defaultItem = { "defectCode": '0', "defLongDesc": 'No Defect' };
                    tempResponseData.defectCodeList.unshift(defaultItem);
                    tempResponseData.defectCodeList.unshift(blankItem);

                    tempResponseData.selectedDefectCode = JSON.stringify(defaultItem);
                    tempResponseData.defectQty = null;
                    tempResponseData.defectCodeDesc = 'No Defect';
                    tempResponseData.tIPopup = {
                        "chamber": null,
                        "station": null,
                        "temp":    null,
                        "testSet": null,
                        "channel": null,
                        "voltage": null,
                        "system":  null,
                        "cycle":   null,
                        "vib":     null,
                        "notes":   null
                    };

                    // Adding a value field to hold the input values for the custom popup screen.
                    if (tempResponseData.operationCustomPopup && tempResponseData.operationCustomPopup.numericFields) {
                        tempResponseData.operationCustomPopup.numericFields.forEach( item => {
                            item.value = '';
                        });
                    }
                    if (tempResponseData.operationCustomPopup && tempResponseData.operationCustomPopup.textFields) {
                        tempResponseData.operationCustomPopup.textFields.forEach(item => {
                            item.value = '';
                        });
                    }

                    domain.addData(tempResponseData);
                    // It seems to create a different object so need to retrieve the new object and pass that back.
                    resolve(domain.getData());
                });
            }   
        })
    }

  
    getStandardRemarkMemo(qryParms: { standardTextMtsn: any; businessUnit: any; }) {
        let parms: MemoRequestDTO = {
            "rStatus":      'A',
            "mtsn":         qryParms.standardTextMtsn,
            "moduleType":   'G',
            "businessUnit": qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu.
        };
        return this.angularDataService.getStandardRemarkMemo(parms);
    }
    validateToolNumber(toolNum: string, toolUsage: any[], skillsToEmpList: any, gageValidate: string) {
       return new Promise( resolve => {
           let validation = {} as any;
           const dupExits = toolUsage.some((row: { toolNum: any; }) => {
               return (row.toolNum === toolNum);
           });
   
           if (dupExits) {
               validation.validated = false;
               validation.message = "ERROR: The Asset Number, " + toolNum + ", has already been entered.";
               validation.askToContinue = false;
               validation.toolNumDesc = "";
               resolve(validation);
           } else {
               this.angularDataService.validateToolNumber(toolNum, gageValidate).pipe(map(response => response.body)).subscribe(result => {
                   resolve({
                       "validated":     tempResponseData.validated,
                       "message":       tempResponseData.message,
                       "askToContinue": tempResponseData.askToContinue,
                       "toolNumDesc":   tempResponseData.toolNumDesc
                   });
               });
           }
       })
    }

    appendStandardRemarkModalValue(standardRemarkAttachSettings: { moduleType: any; businessUnit: any; attachmentGrp: any; }, resultAttachSettings: { moduleType: any; businessUnit: any; attachmentGrp: number; }, resultAttachmentGrp: number) {
        let copyAttachmentsDTO = {
            "copyFromAttachmentDTO": {},
            "copyToAttachmentDTO":   {}
        };

        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = standardRemarkAttachSettings.moduleType;
        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = standardRemarkAttachSettings.businessUnit;
        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = standardRemarkAttachSettings.attachmentGrp;

        copyAttachmentsDTO.copyToAttachmentDTO.moduleType = resultAttachSettings.moduleType;
        copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = resultAttachSettings.businessUnit;
        copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = resultAttachSettings.attachmentGrp;

        this.angularDataService.copyAttachments(copyAttachmentsDTO)
            .subscribe(result => {
                resultAttachmentGrp = result;
                resultAttachSettings.attachmentGrp = result;
            });
    }

    getSerialReworkOrScrap(qryParms: SerialReworkRequestDTO) {
        return new Promise(resolve => {
            this.angularDataService.getSerialReworkOrScrap(qryParms).pipe(map(response => response.body)).subscribe(result => {
                resolve({ "ComponentParts": result });
            });
        })
    }

    getSupplierFromReceiver(params: SupplierFromReceiverRequestDTO) {
        return this.angularDataService.getSupplierFromReceiver(params).pipe(map(response => response.body));
    }
    getSupplierSiteCodes(params: SupplierSiteCodesRequestDTO) {
        return this.angularDataService.getSupplierSiteCodes(params).pipe(map(response => response.body));
    }

    getSerialRework(qryParams: SerialReworkRequestDTO) {
        return this.angularDataService.getSerialRework(qryParams).pipe(map(response => response.body));
    }
    getSerialScrap(qryParams: SerialReworkRequestDTO) {
        return this.angularDataService.getSerialScrap(qryParams).pipe(map(response => response.body));
    }

    getComponentRefDesFromBOM(qryParams: ComponentRefDesFromBOMRequestDTO) {
        return this.angularDataService.getComponentRefDesFromBOM(qryParams).pipe(map(response => response.body));
    }

    getComponentPartFromBOM(qryParams: ComponentPartFromBOMRequestDTO) {
        return this.angularDataService.getComponentPartFromBOM(qryParams).pipe(map(response => response.body));
    }

    getOpenNcSnList(params: OpenNcSnListRequestDTO) {
        return this.angularDataService.getOpenNcSnList(params).pipe(map(response => response.body));
    }
    getNotCompleteSnOperations(params: WorkOrderSnOperationsListRequestDTO) {
        return this.angularDataService.getNotCompleteSnOperations(params).pipe(map(response => response.body));
    }
    validateTestInspect(params: TestInspectValidationRequestDTO) {
        return this.angularDataService.validateTestInspect(params).pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }
    
    saveTestInspect(params: TestInspectSaveRequestDTO) {
        return this.angularDataService.saveTestInspect(params).pipe(map(response => response.body));
    }
    

    //******************************************************************************************************
    // misc functions from controller
    defectToCase(item: { refDesignator: string; partNumber: string; serialNumber: string; lotCode: string; heatCode: string; dateCode: string; supplier: string; traceCode: string; siteCode: string; operatorResponsible: string; }) {
        if (item.refDesignator) {
            item.refDesignator = item.refDesignator.toUpperCase();
        }
        if (item.partNumber) {
            item.partNumber = item.partNumber.toUpperCase();
        }
        if (item.serialNumber) {
            item.serialNumber = item.serialNumber.toUpperCase();
        }
        if (item.lotCode) {
            item.lotCode = item.lotCode.toUpperCase();
        }
        if (item.heatCode) {
            item.heatCode = item.heatCode.toUpperCase();
        }
        if (item.dateCode) {
            item.dateCode = item.dateCode.toUpperCase();
        }
        if (item.supplier) {
            item.supplier = item.supplier.toUpperCase();
        }
        if (item.traceCode) {
            item.traceCode = item.traceCode.toUpperCase();
        }
        if (item.siteCode) {
            item.siteCode = item.siteCode.toUpperCase();
        }
        if (item.operatorResponsible) {
            item.operatorResponsible = item.operatorResponsible.toLowerCase();
        }
    }
    setRetestReinspect(serials: any, setRetstReinspct: string, dataObj: { partNumber?: any; }, currentOperationInfo: ShopFloorWorkOrderStep) {
        let deferred = this.$q.defer();
        let userData = this.angularDataService.getUser().getUserData();
        if (setRetstReinspct === 'T') {
            let parms = {
                "serialNums":   serials,
                "partNumber":   dataObj.partNumber,
                "operation":    currentOperationInfo.operationCode,
                "businessUnit": userData.businessUnit,
                "stepOrder":    currentOperationInfo.stepOrder,
                "stepOrderSub": currentOperationInfo.stepOrderSub
            };
            userData = '';
            this.getSerialRework(parms).then((result: { rework: any; }) => {
                deferred.resolve(tempResponseData.rework);
            });
        } else {
            deferred.resolve(false);
        }

        return deferred.promise;
    }

    getAttachSettings() {
        return {
            "instructionAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            },
            "resultAttachSettings": {
                "isViewOnly":          false,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false,
                "reuseAttachGrp":      true
            },
            "standardRemarkAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "G",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            }
        };
    }

    
    // End controller init functions
    //******************************************************************************************

      //******************************************************************************************
    // grid configurations
    getStandardRemarkColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang['DESCRIPTION'],
                "dataField":    'shortDesc'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang['BUSINESS_UNIT'],
                "dataField":    'businessUnit'
            }
        ];
    }
    getMultDefectColumns(lang: any, dataObject: { defectCodeList?: any; snSetup?: any; }): TipGridColumn[] {
        let data = dataObject.defectCodeList;
        return [
            {
                "alignment": "center",
                "dataField": 'defectCode',
                "lookup":    {
                    "dataSource":  data,
                    "valueExpr":   'defectCode',
                    "displayExpr": 'defectCode'
                },
                "caption":      'Defect Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.defectCode;
                }
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "dataType":  'number',
                "caption":   'Defect Qty'
            }, {
                "alignment":    "center",
                "dataField":    'refDesignator',
                "caption":      'Ref Designator',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.refDesignator) ? options.data.refDesignator.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentRefDesigValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'partNumber',
                "caption":      'Part Number',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.partNumber) ? options.data.partNumber.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'ncRequired',
                "caption":      'Defect Code NC Required',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "dataField":    'isNcRequired',
                "caption":      'NC Required',
                "allowEditing": false,
                "dataType":     'boolean',
            }, {
                "alignment":    "center",
                "dataField":    'failChainRequired',
                "caption":      'Require Fail Chain',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      'Serial Number',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.serialNumber) ? options.data.serialNumber.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentSnValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'lotCode',
                "caption":      'Lot Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.lotCode) ? options.data.lotCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentLotValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'heatCode',
                "caption":      'Heat Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.heatCode) ? options.data.heatCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentHeatValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'dateCode',
                "caption":      'Date Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.dateCode) ? options.data.dateCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentDateValidate === 'D' ? false : true,
            }
        ];
    }
    getTiToolUsageColumns() {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      'Tool Number',
                "dataField":    'toolNum'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      'Description',
                "dataField":    'toolNumDesc'
            }
        ];
    }
    renderTIRecordToolsGrid(user: any) {
        let gridConfig = {
            "bindingOptions": {
                "dataSource": 'vm.dataObject.toolUsageData'
            },
            "columns":               this.getTiToolUsageColumns(),
            "allowColumnReordering": true,
            "allowColumnResizing":   true,
            "columnAutoWidth":       true,
            "editing":               { "mode": 'batch' },
            "paging":                { "pageSize": 7 },
            "pager":                 {
                "showNavigationButtons": false,
                "visible":               true
            },
            "wordWrapEnabled": true,
            "selection":       { "mode": 'single' }
        };
        return gridConfig;
    }

    // end grid configurations
    //********************************************************************************************
}
