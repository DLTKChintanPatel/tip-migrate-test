'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import {GetTotalNcQtyForLinkedNCRequestDTO} from "src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model";
import {IpNcHistoryRequestDTO} from "src/sm_client/app/common/dataservice/dto/ipNcHistoryRequestDTO.model";
import {NonconformListByWorkorderRequestDTO} from "src/sm_client/app/common/dataservice/dto/nonconformListByWorkorderRequestDTO.model";
import {NonconformListRequestDTO} from "src/sm_client/app/common/dataservice/dto/nonconformListRequestDTO.model";
import {SaveInspectionRowRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveInspectionRowRequestDTO.model";
import {TcBOMUpperRequestDTO} from "src/sm_client/app/common/dataservice/dto/tcBOMUpperRequestDTO.model";
import {UpperLowerPartRevRequestDTO} from "src/sm_client/app/common/dataservice/dto/upperLowerPartRevRequestDTO.model";
import {TcGetLowerRequestDTO} from "src/sm_client/app/common/dataservice/dto/tcGetLowerRequestDTO.model";
import {NonconformanceListRequestDTO} from "src/sm_client/app/common/dataservice/dto/nonconformanceListRequestDTO.model";
import {NcTypeRequestDTO} from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import {SpcNumResultsRegisterRequestDTO} from "src/sm_client/app/common/dataservice/dto/spcNumResultsRegisterRequestDTO.model";
import {SaveLabelDataRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model";
import {NcWorkflowHoldStatusRequestDTO} from "src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model";
import {IPInspectionTraceHistRequestDTO} from "src/sm_client/app/common/dataservice/dto/iPInspectionTraceHistRequestDTO.model";
import {SpcSessionUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/spcSessionUpdateRequestDTO.model";
import {TcCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model";
import { SpcSetupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { IPInstructionsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/iPInstructionsListRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { UserSettingsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { LoginIdQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { AllCombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/allCombineAttachmentRequestDTO.model';
@Injectable({
    providedIn: 'root',
})
export class ipInspectResultService {
    constructor ( public angularDataService: AngularDataService) {}

    getMemoText ( request: MemoRequestDTO ) {
        //return this.angularDataService.getMemoText( request ).then( result => result.data );
        return this.angularDataService.getMemoText(request).pipe(
            map(response => response.body)
        );
    }

    getTotalNcQtyForLinkedNC ( params: GetTotalNcQtyForLinkedNCRequestDTO ) {
       // return this.angularDataService.getTotalNcQtyForLinkedNC( params ).then( data => data.data );
        return this.angularDataService.getTotalNcQtyForLinkedNC(params).pipe(
            map(response => response.body)
        );
    }

    getIpNcHistory ( params: IpNcHistoryRequestDTO ) {
        //return this.angularDataService.getIpNcHistory( params ).then( data => data.data );
        return this.angularDataService.getIpNcHistory(params).pipe(
            map(response => response.body)
        );
    }

    getNonconformListByWorkorder ( params: NonconformListByWorkorderRequestDTO ) {
        //return this.angularDataService.getNonconformListByWorkorder( params ).then( data => data.data );
        return this.angularDataService.getNonconformListByWorkorder(params).pipe(
            map(response => response.body)
        );
    }

    getNonconformList ( params: NonconformListRequestDTO ) {
        //return this.angularDataService.getNonconformList( params ).then( data => data.data );
        return this.angularDataService.getNonconformList(params).pipe(
            map(response => response.body)
        );
    }

    ipInspectionSave ( request: SaveInspectionRowRequestDTO ) {
        //return this.angularDataService.ipInspectionSave( request ).then( result => result.data );
        return this.angularDataService.ipInspectionSave(request).pipe(
            map(response => response.body)
        );

    }

    getTraceableBOMUpper ( params: TcBOMUpperRequestDTO ) {
        //return this.angularDataService.getTraceableBOMUpper( params ).then ( data => data.data );
        return this.angularDataService.getTraceableBOMUpper(params).pipe(
            map(response => response.body)
        );
    }

    getConfigurationPartRev ( params: UpperLowerPartRevRequestDTO ) {
        //return this.angularDataService.getConfigurationPartRev( params ).then ( data => data.data );
        return this.angularDataService.getConfigurationPartRev(params).pipe(
            map(response => response.body)
        );
    }

    getConfigurationForNonTraceableIP ( params:TcGetLowerRequestDTO ) {
        //return this.angularDataService.getConfigurationForNonTraceableIP( params ).then ( data => data.data );
        return this.angularDataService.getConfigurationForNonTraceableIP(params).pipe(
            map(response => response.body)
        );
    }

    getOpenNcData ( orderNum, serialNumber, businessUnit ) {
        // var deferred = this.$q.defer();
        // this.angularDataService.getOpenNcData( orderNum, serialNumber, businessUnit ).then( response => {
        //     deferred.resolve( response.data );
        // } );
        // return deferred.promise;
        let params: NonconformanceListRequestDTO = {
            "orderNum": orderNum,
            "serialNumber": serialNumber,
            "businessUnit": businessUnit,
            "masterBusinessUnit": this.angularDataService.getUser().getUserData().masterBusinessUnit // to do
        }
        return this.angularDataService.getOpenNcData(params).pipe(
            map(response => response.body)
        );

    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.angularDataService.getUser().getUserData();
        let params: NcTypeRequestDTO = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        //return this.angularDataService.getNcTypeList( request ).then( result => result.data );
        return this.angularDataService.getNcTypeList(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateSpcSession(params: SpcSessionUpdateRequestDTO) {
        //return this.angularDataService.saveOrUpdateSpcSession(request).then(result => result.data);
        return this.angularDataService.saveOrUpdateSpcSession(params).pipe(
            map(response => response.body)
        );
    }

    registerSpcNumResults(params: SpcNumResultsRegisterRequestDTO) {
       //return this.angularDataService.registerSpcNumResults(request).then(result => result.data);
        return this.angularDataService.registerSpcNumResults(params).pipe(
            map(response => response.body)
        );
    }

    getSpcSetup(params: SpcSetupListRequestDTO) {
       //return this.angularDataService.getSpcSetup(request).then(result => result.data);
        return this.angularDataService.getSpcSetup(params).pipe(
            map(response => response.body)
        );
    }
// to do(arman) -- method is not found in AngularDataService.js
    // listSpcCriteria(params: ) {
    //     //return this.angularDataService.listCriteria(request).then(result => result.data);
    //     return this.angularDataService.listCriteria(params).pipe(
    //         map(response => response.body)
    //     );
    // }

    saveLabelData(params: SaveLabelDataRequestDTO) {
        // return this.angularDataService.saveLabelData(request).then(result => result.data);
        return this.angularDataService.saveLabelData(params).pipe(
            map(response => response.body)
        );
    }

    getCombinedAttachmentGrp(params: AllCombineAttachmentRequestDTO) {
        return this.angularDataService.getCombinedAttachmentGrp(params).pipe(map(response => response.body))
    }

    getDispositionListColumns ( lang, self) {
        //toad call for this page calls these tables, not sure which are needed:
        //IP_TYPE
        //G_ITEM_MASTER
        //IP_RECORD_TO_PROC
        //NONCONFORM
        //IP_TRANSACT ** MAIN ONE
        //SN_UPPER_LEVEL
        //work order MWI070617_001 has 5 dispositions to use
        //if work order is locked and nobody is using. delete the lock from G_LOCK_FILE
        let columns: TipGridColumn[] = [
            {
                "alignment":          "center",
                "dataField":          'configCreated', //
                "caption":            lang.CONFIGURATION_CREATED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.configCreated == 'T' || data.configCreated == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    let newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    "center",
                "dataField":    'serialNum', //IP_TRANSACT.SERIAL_NUM
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":     "center",
                "dataField":     'heatCode', //IP_TRANSACT.HEAT_CODE
                "caption":       lang.HEAT_CODE,
                "allowEditing":  (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     'dateCode', //IP_TRANSACT.DATE_CODE
                "caption":       lang.DATE_CODE,
                "allowEditing":  (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     'lotCode', //IP_TRANSACT.LOT_CODE
                "caption":       lang.LOT_CODE,
                "allowEditing":  (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    'quantity', //IP_TRANSACT.QUANTITY
                "caption":      lang.QUANTITY,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'mrpStatus', //IP_TRANSACT.MRP_STATUS
                "caption":      lang.DISPOSITION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'whoResp',
                "caption":      lang.REVISED_BY,
                // TODO: Nasif - use ng-template
                // "cellTemplate": ( container, options ) => {
                //     if ( options.data.whoResp ) {
                //         container.append( `${options.data.whoResp} ` );
                //         container.append( $compile( `<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>` )( $scope ) );
                //     }
                // },
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'dateTransact', //IP_TRANSACT.DATE_TRANSACT
                "dataType":     'date',
                "caption":      lang.DATE_TRANSACTED,
                "allowEditing": false
                //need hours/min/seconds
            },
            {
                "alignment":    "center",
                "dataField":    'childNcNumber',
                "caption":      lang.NC_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'childNcsnStatus',
                "caption":      lang.NC_STATUS,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'storedUid', //IP_TRANSACT.STORED_UID
                "caption":      lang.STORED_UID,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'concatenatedUid', //IP_TRANSACT.CONCATENATED_UID
                "caption":      lang.CONCAT_UID,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'uidConfirmed', //IP_TRANSACT.UID_CONFIRMED
                "caption":      lang.UID_CONFIRMED,
                "allowEditing": false
            }
        ];

        return columns;
    }

    getIpResultLinkedNcGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption":   lang.QUANTITY
            }
        ];
        return columns;
    }

    getNcTypeListGridColumns ( lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.NC_TYPE_DESCRIPTION
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'typeSrClass',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // }
        ];
        return columns;
    }

    getCreateNcPromptGridColumns ( lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.SERIAL_NUMBER,
                "dataField":    'sn'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.NCNUMBER,
                "dataField":    'ncnumber'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.NC_SUMMARY,
                "dataField":    'ncSummary'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.STATUS,
                "dataField":    'ncStatus'
            }
        ];

        return columns;
    }

    getSelectCriteriaGridColumns ( lang, isTraceble) {
        let columns: TipGridColumn[] = [
            {
                "caption":   lang.SERIAL_NUMBER,
                "alignment": "center",
                "dataField": 'serialNumber',
                "sortIndex": 0,
                "sortOrder": "asc",
                "visible":   isTraceble
            }, {
                "caption":   lang.CRITERIA_CODE,
                "alignment": "center",
                "dataField": 'critCode',
                "sortIndex": 1,
                "sortOrder": "asc"
            }, {
                "caption":   lang.DESCRIPTION,
                "alignment": "center",
                "dataField": 'critDesc'
            }, {
                "caption":   lang.QUANTITY,
                "alignment": "center",
                "dataField": 'failQty'
            }, {
                "caption":   lang.DEFECT_CODE,
                "alignment": "center",
                "dataField": 'defectCode'
            }
        ];
        return columns;
    }

    getBomPartRevListColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            }

        ];
        return columns;
    }

    createTc ( params: TcCreateRequestDTO ) {
        //return this.angularDataService.createTc( params ).then ( data => data.data );
        return this.angularDataService.createTc(params).pipe(
            map(response => response.body)
        );
    }

    getTraceHistoryGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'prevWorkOrder',
                "caption":   lang.PREVIOUS_WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR
            },
            {
                "alignment": 'center',
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.ELAPSED_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'retestInsp',
                "caption":   lang.RETEST_INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   lang.DEFECT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'defectnum',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operresp',
                "caption":   lang.OPERATOR_RESPONSIBLE
            },
            {
                "alignment": 'center',
                "dataField": 'referenceDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'component',
                "caption":   lang.COMPONENT_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'compvend',
                "caption":   lang.COMPONENT_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "dataType":  'date',
                "caption":   lang.DATE_OF_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ipsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'isTextRevised',
                "caption":   lang.TEXT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'isAttachmentRevised',
                "caption":   lang.ATTACHMENT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            }
        ];
        return columns;
    }

    getTccTop (self) {
        let tccTopView = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "dataSource":       self.tccData,
                "bindValue":        "operationCode",
                "ngClickEvent":     self.openOperationFind
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "dataSource":       self.tccData,
                "bindValue":        "workOrder",
                "ngClickEventName":  self.openTccWorkOrderFind,
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "dataSource":       self.tccData,
                "bindValue":        "partNumber",
                "ngClickEventName": self.openTccPartFind
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "dataSource":      self.tccData,
                "maxlength":      20,
                "bindValue":      "partRevision"
            },
        ];
        return tccTopView;
    }

    getTccMiddle(self?): TipQaUiElement[] {
        let tccMiddleView: TipQaUiElement[] = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom(self?): TipQaUiElement[] {
        let tccBottomView: TipQaUiElement[] = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }

    getTraceHistoryList(params: IPInspectionTraceHistRequestDTO) {
        //return this.angularDataService.getTraceHistoryList(params).then(result => result.data);
        return this.angularDataService.getTraceHistoryList(params).pipe(
            map(response => response.body)
        );
    }

    checkSerialsForNcHoldStatus ( params: NcWorkflowHoldStatusRequestDTO ) {
        //return this.angularDataService.checkSerialsForNcHoldStatus( request ).then( result => result.data );
        return this.angularDataService.checkSerialsForNcHoldStatus(params).pipe(
            map(response => response.body)
        );
    }

    getSfeClockState() {
        return this.angularDataService.getSfeClockState();
    }

    getIPInstructionsTextList( params: IPInstructionsListRequestDTO ) {
        return this.angularDataService.getIPInstructionsTextList(params).pipe(
            map(response => response.body)
        );
    }

    getSnPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSnPwAdmin(params).pipe(
            map(response => response.body)
        );
    }

    getUserPref(params: UserSettingsRequestDTO) {
        return this.angularDataService.getUserPref(params).pipe(
            map(response => response.body)
        );
    }
    
    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup().pipe(
            map(response => response.body)
        );
    }
    
    getLoginIdQueryResult(params: LoginIdQueryRequestDTO) {
        return this.angularDataService.getLoginIdQueryResult(params).pipe(
            map(response => response.body)
        );
    }

    getLinkedNCCount ( params: GetTotalNcQtyForLinkedNCRequestDTO ) {
         return this.angularDataService.getLinkedNCCount(params).pipe(
             map(response => response.body)
         );
     }

}

