'use strict';
import { Injectable } from "@angular/core";
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {AttachmentRequestDTO} from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";
import {ActionCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/actionCodeListRequestDTO.model";
import {FindingCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model";
import {GetCustomDataCalcRunTimeDataRequestDTO} from "src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataRequestDTO.model";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { RICriteriaAuxRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaAuxRequestDTO.model';
import { RICriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRequestDTO.model';
import { RIIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { ReceivingInspectionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordDTO.model';
import { RICriteriaRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRecordDTO.model';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { RIInspectSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIInspectSaveRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { RICriteriaInsertRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaInsertRequestDTO.model';
import { RIBlankCritInsertRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIBlankCritInsertRequestDTO.model';
import { RIBlankCritModRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIBlankCritModRequestDTO.model';
import { RIDeleteCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIDeleteCriteriaRequestDTO.model';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { SaveRiNumCustomDataCalcHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRiNumCustomDataCalcHistRequestDTO.model';
import * as lodash from 'lodash';
import { formatNumberValue } from "src/sm_client/app/utils/numberUtils";

@Injectable({
    providedIn: 'root',
  })
export  class ReceivingInspectionCriteriaService {
    constructor ( public angularDataService: AngularDataService) {}

    riGetRiFirstArticle(params: RICriteriaAuxRequestDTO) {
        return this.angularDataService.riGetRiFirstArticle(params).pipe(map(response => response.body));
    }

    getRiCriteriaList(params: RICriteriaRequestDTO) {
        return this.angularDataService.getRiCriteriaList(params).pipe(map(response => response.body));
    }

    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    getRiInspectAuxData(params: RICriteriaAuxRequestDTO) {
        return this.angularDataService.getRiInspectAuxData(params).pipe(map(response => response.body));
    }

    riSaveRiCriteriaList(params: RIInspectSaveRequestDTO) {
        return this.angularDataService.riSaveRiCriteriaList(params).pipe(map(response => response.body));
    }

    getCommonCriteriaListForRiProcess(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getCommonCriteriaListForRiProcess(params).pipe(map(response => response.body));
    }

    riAddCritToInspection(params: RICriteriaInsertRequestDTO) {
        return this.angularDataService.riAddCritToInspection(params).pipe(map(response => response.body));
    }

    riAddBlankCriteria(params: RIBlankCritInsertRequestDTO) {
        return this.angularDataService.riAddBlankCriteria(params).pipe(map(response => response.body));
    }

    modifyBlankCriteria(params: RIBlankCritModRequestDTO) {
        return this.angularDataService.modifyBlankCriteria(params).pipe(map(response => response.body));
    }

    riDeleteCriteria(params: RIDeleteCriteriaRequestDTO) {
        return this.angularDataService.riDeleteCriteria(params).pipe(map(response => response.body));
    }

    listFindingCodes(params: FindingCodeListRequestDTO) {
        return this.angularDataService.getFindingCodeList(params).pipe(map(response => response.body));
    }

    listActionCodes(params: ActionCodeListRequestDTO) {
        return this.angularDataService.listActionCodes(params).pipe(map(response => response.body));
    }

    uploadRiCriteriaResults(params: QIFUploadDTO) {
        return this.angularDataService.uploadRiCriteriaResults(params).pipe(map(response => response.body));
    }

    getRiCustomDataCalcRunTimeData(params: GetCustomDataCalcRunTimeDataRequestDTO) {
        return this.angularDataService.getRiCustomDataCalcRunTimeData(params).pipe(map(response => response.body));
    }

    saveRiNumCustomDataCalcHist(params: SaveRiNumCustomDataCalcHistRequestDTO) {
        return this.angularDataService.saveRiNumCustomDataCalcHist(params).pipe(map(response => response.body));
    }

    getAdhocAttachment(params: AttachmentRequestDTO) {
        return this.angularDataService.getAdhocAttachment(params).pipe(map(response => response.body));
    }

    riDeleteCriteriaRow(params: RIInspectSaveRequestDTO) {
        return this.angularDataService.riDeleteCriteriaRow(params).pipe(map(response => response.body));
    }

    riAddRemainingCriteriaRows(params: RIInspectSaveRequestDTO) {
        return this.angularDataService.riAddRemainingCriteriaRows(params).pipe(map(response => response.body));
    }

    riAddCriteriaRow(params: RIInspectSaveRequestDTO) {
        return this.angularDataService.riAddCriteriaRow(params).pipe(map(response => response.body));
    }

    countRIResultRows(riResultPk: number, rows: RICriteriaRecordDTO[]): number{
        let count = 0;
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].riResultPk == riResultPk) {
                count++;
            }
        }
        return count;
    }

    shouldShowPassFailQty(options: any, riCriteriaListData: RICriteriaRecordDTO[]): boolean {
        let showPassFailQty = true;
        if (options.data && options.data.sampleSize > 1
            && this.countRIResultRows(options.data.riResultPk, riCriteriaListData) == options.data.sampleSize
            && ((options.data.measurementType == 'A' && isNullOrEmpty(options.data.attribute))
                || (options.data.measurementType == 'V' && isNullOrEmpty(options.data.measure)))) {
            showPassFailQty = false;
        }
        return showPassFailQty;
    }

    calculateCellValueForDefectCode(defectCode: any, inspectionData: any): string {
        if (!isNullOrUndefined(inspectionData.defectCodes)) {
            let defectCodeData = inspectionData.defectCodes.filter(item => item.defectCode == defectCode);
            return defectCodeData[0] ? (defectCodeData[0].defectCode + (defectCodeData[0].defLongDesc ? " - " + defectCodeData[0].defLongDesc : '')) : '';
        } else {
            return "";
        }
    }

    getReceivingInspectionCriteriaColumns(lang: Map<string, string>, riSetup: RiSetup, riRecord: ReceivingInspectionRecordDTO, riCriteriaListData: RICriteriaRecordDTO[], inspectionData: any, allowEdit: boolean, self: any){
        let columns: TipGridColumn[] = [ {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'critCode',
            "caption":      lang['CRITERIA_CODE'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'critDesc',
            "caption":      lang['DESCRIPTION'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'crit3dPartName',
            "caption":      "3D Part",
            "allowEditing": false,
            "cssClass":     'readonly',
            "visible":      true,
            "showInColumnChooser": true,
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'sampleSize',
            "caption":      lang['SAMPLE_SIZE'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'specMin',
            "caption":      lang['MIN_FOR_CRITERIA_COLUMN'],
            "allowEditing": false,
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if (options.data.specMin != null && options.data.minDecimalPrecision != null) {
                    cellElement[0].innerText = Number(options.data.specMin).toFixed(options.data.minDecimalPrecision);
                } else {
                    cellElement[0].innerText = options.data.specMin;
                }
            }),
            "cssClass": 'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'measure',
            "dataType":     'string',
            "caption":      lang['VARIABLE_ACTUAL'],
            "allowEditing": allowEdit,
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if(options.data.measure != null && options.data.minDecimalPrecision != null) {
                    cellElement[0].innerText = Number(options.data.measure).toFixed(options.data.minDecimalPrecision);
                } else {
                    cellElement[0].innerText = options.data.measure;
                }
                if(options.data.measurementType == 'A') {
                    $(container).prop('readonly', 'true');
                }
                if(options.data.measure !== null && options.data.measure !== undefined && !options.data.isMeasurementFailed) {
                    cellElement.addClass('tip-green-background')
                } else if (options.data.measure !== null && options.data.measure !== undefined  && options.data.isMeasurementFailed) {
                    cellElement.addClass('tip-red-background');
                }
                if(options.data.measurementType == "V" && options.data.toleranceType == "P" && (options.data.charDimProperties != null && options.data.charDimProperties != '')) {
                var inspect = $('<i class="fa fa-ellipsis-v pull-right cell-findform" (click)="openRecordMeasurementPopUp(options.rowIndex)"></i>');
                cellElement.append(inspect);
                }
            }), 
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'specMax',
            "caption":      lang['MAX_FOR_CRITERIA_COLUMN'],
            "allowEditing": false,
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if (options.data.specMax != null && options.data.minDecimalPrecision != null) {
                    cellElement[0].innerText = Number(options.data.specMax).toFixed(options.data.minDecimalPrecision);
                } else {
                    cellElement[0].innerText = options.data.specMax;
                }
            }),
            "cssClass": 'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'passQty',
            "caption":      lang['PASS_QUANTITY'],
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if (this.shouldShowPassFailQty(options, riCriteriaListData)) {
                    cellElement[0].innerText = options.data.passQty;
                } else {
                    cellElement[0].innerText = '';
                }
            }),
            "editorOptions": {
                "step": 0
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'failQty',
            "caption":      lang['FAIL_QUANTITY'],
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if (this.shouldShowPassFailQty(options, riCriteriaListData)) {
                    cellElement[0].innerText = options.data.failQty;
                } else {
                    cellElement[0].innerText = '';
                }
            }),
            "editorOptions": {
                "step": 0
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'attribute',
            "caption":      lang['PASS_FAIL_ATTRIBUTE'],
            "lookup": {
                "dataSource": [
                    { "key": 'PASS', "value": 'PASS' },
                    { "key": 'FAIL', "value": 'FAIL' },
                    { "key": '', "value": '' } ],
                "valueExpr":   'key',
                "displayExpr": 'value'
            },
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if(options.data.measurementType !== 'V'){
                    cellElement[0].innerText = options.data.attribute;
                    if (options.data.attribute == 'PASS') {
                        cellElement.addClass('tip-green-background');
                    } else if (options.data.attribute == 'FAIL') {
                        cellElement.addClass('tip-red-background');
                    }
                } else {
                    cellElement.addClass('tip-gray-background');
                }
                
            }),
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'defectCode',
            "caption":      lang['DEFECT_CODE'],
         
            "lookup": {
                "dataSource": (options) => {
                    let defectCodeList = lodash.cloneDeep(self.inspectionData.defectCodes) ?? [];
                    defectCodeList.push({ "defectCode": '' });
                    let dataSourceConfiguration = {
                        "store": defectCodeList
                    };
                    return dataSourceConfiguration;
                },
                "valueExpr":   'defectCode',
                "displayExpr": (item) => {
                    if (item) {
                        return item.defectCode + (item.defLongDesc ? " - " + item.defLongDesc : "");
                    }
                }
            },
            "cellTemplate": ( (container, options) => {
                const cellElement = $(container);
                if (options.data && ((options.data.sampleSize > 1 && options.data.measurementType == 'A' && this.countRIResultRows(options.data.riResultPk, riCriteriaListData) == 1 && options.data.failQty > 0) || options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                    cellElement[0].innerText = options.data.defectCode ? this.calculateCellValueForDefectCode(options.data.defectCode, self.inspectionData) : "";
                } else {
                    cellElement[0].innerText = '';
                }
            }),
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'operationStatus',
            "visible": true,
            "caption":      lang['CRITERIA_STATUS'],
            "lookup": {
                "dataSource": (options) => {
                    let gOperationStatusList = lodash.cloneDeep(self.inspectionData.operationStati) ?? [];
                    gOperationStatusList.push({ "statusCode": '' });
                    let dataSourceConfiguration = {
                        "store": gOperationStatusList
                    };
                    return dataSourceConfiguration;
                },
                "valueExpr":   'statusCode',
                "displayExpr": 'statusCode'
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'serialNum',
            "visible":      riRecord.isSerialized == 'T' ? true : false,
            "caption":      lang['SERIAL_NUMBER'],
            "lookup": {
                "dataSource": (options) => {
                    let transactList = lodash.cloneDeep(self.inspectionData.transactList) ?? [];
                    transactList.push({ "beginningSn": '' });
                    let dataSourceConfiguration = {
                        "store": transactList
                    };
                    return dataSourceConfiguration;
                },
                "valueExpr":   'beginningSn',
                "displayExpr": 'beginningSn'
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'currentLevel',
            "caption":      lang['CURRENT_LEVEL'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'inspectionLevel',
            "caption":      lang['INSPECTION_LEVEL'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'planCode',
            "caption":      lang['METHOD'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":          'center',
            "minWidth":           100,
            "dataField":          'faiComplete',
            "caption":            lang['FAI_COMPLETE'],
            "calculateCellValue": (data) => {
                let cellValue = (data.faiComplete == 'T') ? true : false;
                return cellValue;
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'aql',
            "caption":      lang['AQL'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'rejectQty',
            "caption":      lang['C_QUOTE'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'defectLocation',
            "caption":      lang['DEFECT_LOCATION'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'classification',
            "caption":      lang['CLASSIFICATION_CODE'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'childNcsn',
            "caption":      lang['NC_NUMBER'],
            "allowEditing": false,
            "cssClass":     'readonly',
            "cellTemplate": (cellElement, options) => {
                const container = $(cellElement);
                if (options?.data?.childNcsn && (options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                    container[0].innerText = options.data.childNcsn;
                } else {
                    container[0].innerText = '';
                }
            }
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'ncStatus',
            "caption":      lang['NC_STATUS'],
            "allowEditing": false,
            "cssClass":     'readonly',
            "cellTemplate": (cellElement, options) => {
                const container = $(cellElement);
                if (options?.data?.ncStatus && (options.data.isMeasurementFailed || (options.data.measurementType == 'A' && options.data.attribute == 'FAIL'))) {
                    container[0].innerText = options.data.ncStatus;
                } else {
                    container[0].innerText = '';
                }
            }
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'measurementReq',
            "caption":      lang['MEASUREMENT_REQUIRED'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'skillLevel',
            "caption":      lang['SKILL_LEVEL'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'componentPartNumber',
            "caption":      lang['COMPONENT_PART_NUMBER'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'componentPartDesc',
            "caption":      lang['COMPONENT_PART_NUMBER_DESCRIPTION'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'referenceLocation',
            "caption":      lang['REFERENCE_LOCATION'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'loginId',
            "caption":      lang['REVISED_BY'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'revisionDate',
            "caption":      lang['DATE_REVISED'],
            "dataType":     'date',
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'critRev',
            "caption":      lang['REVISION'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'critType',
            "caption":      lang['CRITERIA_TYPE'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'originatingBusinessUnit',
            "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'piece',
            "caption":      lang['PIECE'],
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'target',
            "caption":      lang['TARGET'],
            "allowEditing": false,
            "cellTemplate": ( ( container, options ) => {
                const cellElement = $(container);
                if (options.data.target != null && options.data.minDecimalPrecision != null) {
                    cellElement[0].innerText = Number(options.data.target).toFixed(options.data.minDecimalPrecision);
                } else {
                    cellElement[0].innerText = options.data.target;
                }
            }),
            "cssClass": 'readonly',
        },
        {
            "alignment":    "center",
            "dataField":    'standardDeviation',
            "caption":      lang["STANDARD_DEVIATION"],
            "allowEditing": false,
            "cellTemplate": (cellElement, options) => {
                const container = $(cellElement);
                if (options.data && options.data.measurementType == 'V' ) {
                    container[0].innerText = isNullOrUndefined(options.data.standardDeviation) ? 
                                                options.data.standardDeviation : options.data.standardDeviation.toFixed(6);
                } else {
                    container[0].innerText = '';
                }
            },
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'units2',
            "caption":      lang['UOM'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'minDecimalPrecision',
            "caption":      lang['MINIMUM_DECIMAL_PRECISION'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'measurementType',
            "caption":      lang['AV_TYPE'],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'actionCode',
            "caption":      lang['ACTION'],
            "lookup": {
                "dataSource": (options) => {
                    let dataSourceConfiguration = {
                        "store": self.actionList ? self.actionList : []
                    };
                    return dataSourceConfiguration;
                },
                "valueExpr":   'actionCode',
                "displayExpr": 'actionCode'
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'findingCode',
            "caption":      lang['FINDING'],
            "lookup": {
                "dataSource":  (options) => {
                    let dataSourceConfiguration = {
                        "store": self.findingList ? self.findingList : []
                    };
                    return dataSourceConfiguration;
                },
                "valueExpr": 'findingCode',
                "displayExpr": 'findingCode'
            },
            "allowEditing": allowEdit
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'kCriterion',
            "caption":      lang['K_CRITERION'],
            "cssClass":     'readonly',
            "allowEditing": false,
            "format":       formatNumberValue('fixedPoint', 6)
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'fCriterion',
            "caption":      lang['F_CRITERION'],
            "cssClass":     'readonly',
            "allowEditing": false,
            "format":       formatNumberValue('fixedPoint', 6)
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'kQualityIndex',
            "caption":      lang['K_QUALITY_INDEX'],
            "cssClass":     'readonly',
            "allowEditing": false,
            "format":       formatNumberValue('fixedPoint', 6)
        },
        {
            "alignment":    'center',
            "minWidth":     100,
            "dataField":    'fValue',
            "caption":      lang['F_VALUE'],
            "cssClass":     'readonly',
            "allowEditing": false,
            "format":       formatNumberValue('fixedPoint', 6)
        },
        {
            "alignment":          'center',
            "minWidth":           100,
            "dataField":          'critIs100PctRequired',
            "dataType":           'boolean',
            "caption":            lang['CRIT_IS_100_PCT_REQUIRED'],
            "cssClass":           'readonly',
            "allowEditing":       false,
            "calculateCellValue": ( (data) => {
                let cellvalue = (data.critIs100PctRequired == 'T' || data.critIs100PctRequired == true) ? true : false;
                return cellvalue;
            }),
        },
        {
            "alignment":    'center',
            "dataField":    'gdtPrimary',
            "caption":      lang['GDT'],
            // "cellTemplate": ( (cellElement, cellInfo) => {
            //     cellElement.append("<div>" + cellInfo.text + "</div>")
            //         .css("font-family", "verisurfgdt");
            // }),
            "allowEditing": false,
            "cssClass":     'readonly',
            "cellTemplate":     "gdtPrimaryTemplate",
            "editCellTemplate": "gdtPrimaryTemplate",
        },
        {
            "alignment":    'center',
            "dataField":    'gdtDescription',
            "caption":      lang['GDT_DESC'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'negativeTolerance',
            "caption":      lang['NEGATIVE_TOLERANCE'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'bilateralTolerance',
            "caption":      lang['BILETERAL_TOLERANCE'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'positiveTolerance',
            "caption":      lang['POSITIVE_TOLERANCE'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'toleranceType',
            "caption":      lang['TOLERANCE_CONTROL'],
            "allowEditing": false,
            "cssClass":     'readonly'
		},
        {
            "alignment":    'center',
            "dataField":    'mean',
            "caption":      lang['MEAN'],
            "allowEditing": false,
            "cssClass":     'readonly',
            "cellTemplate": (cellElement, options) => {
                const container = $(cellElement);
                if (options.data && options.data.measurementType == 'V' ) {
                    container[0].innerText = isNullOrUndefined(options.data.mean) ? 
                                                options.data.mean : options.data.mean.toFixed(6);
                } else {
                    container[0].innerText = '';
                }
            },
        },
        {
            "alignment":    'center',
            "dataField":    'percentQty',
            "cssClass":     'readonly',
            "allowEditing": false,
            "caption":      lang['QUANTITY_OR_PERCENTAGE']
        }
        ];
        return columns;
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>, retrievalMethods: { Method: string; }[]) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['IDENTIFIER']
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['TEST_NAME']
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang['FINAL'],
                "calculateCellValue": (data) => {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": (rowData, value) => {
                    var newValue = (value == true ? 'T' : 'F');
                    // this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['VALUE_DESCRIPTION']
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang['VARIABLE_ACTUAL'],
                "cellTemplate": ( container, options ) => {
                    const cellElement = $(container);
                    if (options.data.measure != null && options.data.minDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.measure).toFixed(options.data.minDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.measure;
                    }
                    if ( options.data.retrievalMethod == 'Formula' ) {
                        cellElement.addClass('readonly');
                    } else {
                        cellElement.addClass('tip-yellow-background');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                cellElement.addClass('tip-green-background');
                            } else {
                                cellElement.addClass('tip-red-background');
                            }
                        } else  {
                            if (options.data.retrievalMethod != 'Formula') {
                                cellElement.addClass('tip-yellow-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['RETRIEVAL_METHOD'],
                "lookup":       {
                    "dataSource":  retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['TOLERANCE_MIN']
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['TOLERANCE_MAX']
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "allowEditing": false,
                "caption":      lang['FORMULA'],
                "minWidth":     300
            }
        ];
        return columns;
    }

    getRiFaiColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": "center",
                "dataField": 'supersededPartNumber',
                "caption":   lang['SUPERSEDED_BY_PART_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'supersededPartRevision',
                "caption":   lang['SUPERSEDED_BY_PART_REVISION']
            },
            {
                "alignment": "center", //Reactivate first article
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'firstDate',
                "dataType":  'date',
                "caption":   lang['DATE_OF_FIRST_ARTICLE_INSPECTION']
            },
            {
                "alignment": "center",
                "dataField": 'reasonForReactivation',
                "caption":   lang['REASON_FOR_REACTIVATE']
            },
            {
                "alignment": "center",
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
                "alignment":    "center",
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "cellTemplate": "revisedByViewTemplate",
            },
            {
                "alignment": "center",
                "dataField": 'partType',
                "caption":   lang['PART_TYPE']
            },
            {
                "alignment": "center",
                "dataField": 'faiType',
                "caption":   lang['FAI_TYPE']
            },
            {
                "alignment": "center",
                "dataField": 'reason',
                "caption":   lang['REASON_FOR_PARTIAL']
            },
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
                "alignment":    "center",
                "dataField":    'reviewedBy',
                "caption":      lang['REVIEWED_BY'],
                "cellTemplate": "reviewedByViewTemplate",
            },
            {
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang['REVIEWED_DATE']
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang['PO_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'ipsn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'faiComplete',
                "caption":   lang['FIRST_ARTICLE_INSPECTION_COMPLETE']
            },
            {
                "alignment":    "center",
                "dataField":    'completedBy',
                "caption":      lang['COMPLETED_BY'],
                "cellTemplate": "completedByViewTemplate",
            },
            {
                "alignment": "center",
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang['DATE_COMPLETED']
            },
            {
                "alignment": "center",
                "dataField": 'hardCopy',
                "caption":   lang['HARD_COPY_PRINTOUT_ON_FILE']
            },
            {
                "alignment": "center",
                "dataField": 'designChange',
                "caption":   lang['DESIGN_CHANGE']
            },
            {
                "alignment": "center",
                "dataField": 'configEffectiveDate',
                "dataType":  'date',
                "caption":   lang['CONFIGURATION_EFFECTIVE_DATE']
            },
            {
                "alignment": "center",
                "dataField": 'mfgSources',
                "caption":   lang['MANUFACTURING_SOURCES']
            },
            {
                "alignment": "center",
                "dataField": 'mfgProcesses',
                "caption":   lang['MANUFACTURING_PROCESSES']
            },
            {
                "alignment": "center",
                "dataField": 'mfgInspMethods',
                "caption":   lang['MANUFACTURING_INSPECTION_METHODS']
            },
            {
                "alignment": "center",
                "dataField": 'mfgLocation',
                "caption":   lang['MANUFACTURING_LOCATION']
            },
            {
                "alignment": "center",
                "dataField": 'toolingMaterials',
                "caption":   lang['TOOLING_MATERIALS']
            },
            {
                "alignment": "center",
                "dataField": 'naturalManMadeEvent',
                "caption":   lang['NATURAL_MAN_MADE_EVENT']
            },
            {
                "alignment": "center",
                "dataField": 'productionLapse',
                "caption":   lang['PRODUCTION_LAPSE']
            },
            {
                "alignment": "center",
                "dataField": 'faiOther',
                "caption":   lang['OTHER']
            },
            {
                "alignment": "center",
                "dataField": 'customerApprovalReq',
                "caption":   lang['CUSTOMER_APPROVAL_REQUIRED']
            },
            {
                "alignment": "center",
                "dataField": 'customerEngEval',
                "caption":   lang['CUSTOMER_ENGINEERING_EVALUATION']
            },
            {
                "alignment": "center",
                "dataField": 'customerOversightReq',
                "caption":   lang['CUSTOMER_OVERSIGHT_REQUIRED']
            },
            ];
        return columns;
    }

}

