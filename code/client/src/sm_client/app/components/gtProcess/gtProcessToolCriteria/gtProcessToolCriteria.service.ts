'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ActionCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/actionCodeListRequestDTO.model';
import { DeleteGtProcessRowRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteGtProcessRowRequestDTO.model';
import { FindingCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model';
import { SkillLevelListByLogInIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/skillLevelListByLogInIdRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtProcessToolCriteria } from './gtProcessToolCriteria.component';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { SaveGSkillLevelOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/domain/SaveGSkillLevelOverrideRequestDTO.model';
// MIGRATION: UI-Router removed, using Angular Router
@Injectable({
  providedIn: 'root'
})

export class GtProcessToolCriteriaService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  
    listActionCodes(params: ActionCodeListRequestDTO) {
        return this.angularDataService.listActionCodes(params).pipe(
        map(response => response.body)
        );
    }

    listFindingCodes(params: FindingCodeListRequestDTO) {
        return this.angularDataService.getFindingCodeList(params).pipe(
            map(response => response.body)
        );
    }

    getAdhocAttachment(params: AttachmentRequestDTO) {
        return this.angularDataService.getAdhocAttachment(params).pipe(map(response => response.body));
    }

    getGtToolCriteriaColumns(lang: Map<string, string>, self: GtProcessToolCriteria) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'gtProcessToolCriteriaGrid1',
                "alignment":    "center",
                "dataField":    'gtsn',
                "caption":      lang["SEQUENCE_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid2',
                "alignment":    "center",
                "dataField":    'critCode',
                "caption":      lang["CRITERIA_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid3',
                "alignment":    "center",
                "dataField":    'critDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            //Cant find serial number in Db
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang["SERIAL_NUMBER"],
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'piece',
                "caption":      lang["PIECE"],
                "allowEditing": true,
            },
            {
				"id":	'gtProcessToolCriteriaGrid4',
                "alignment":    "center",
                "dataField":    'minimumNumberToolsRequired',
                "caption":      lang["MINIMUM_NUMBER_OF_TOOL_REQUIRED"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid5',
                "alignment":    "center",
                "dataField":    'minimumDecimalPrecision',
                "caption":      lang["MINIMUM_DECIMAL_PRECISION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid6',
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang["MIN"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.specMin;
                    }
                }
            },
            {
				"id":	'gtProcessToolCriteriaGrid7',
                "alignment":    "center",
                "dataField":    'target',
                "caption":      lang["TARGET"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType": 'number',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.target).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.target;
                    }
                },
            },
            {
				"id":	'gtProcessToolCriteriaGrid8',
                "alignment":    "center",
                "dataField":    'specMax',
                "caption":      lang["MAX"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.specMax != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.specMax).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.specMax;
                    }
                }
            },
            {
				"id":	'gtProcessToolCriteriaGrid9',
                "alignment":    "center",
                "dataField":    'units2',
                "caption":      lang["UOM"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            //duplicate measure required
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang["REQUIRED"],
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'measurementType',
                "caption":      lang["AV_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid10',
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang["VARIABLE_ACTUAL"],
                "dataType":     'string',
                "cellTemplate": function (container, options) {
                    let cellElement = $(container);
                    if (options.data.measure != null && options.data.minimumDecimalPrecision != null) {
                        cellElement.append(`${Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision)} `);
                    } else if (options.data.measure || options.data.measure === 0) {
                        cellElement.append(`${options.data.measure}`);
                    } else {
                        cellElement.append(`${""} `);
                    }
                    if (options.data.measurementType == "A") {
                        cellElement.addClass('readonly');
                    } else {
                        if (options.data.measure || options.data.measure === 0) {
                            if ((options.data.specMin || options.data.specMin === 0) && (options.data.specMax || options.data.specMax === 0)) {
                                if ((options.data.measure >= options.data.specMin) && (options.data.measure <= options.data.specMax)) {
                                    cellElement.addClass('tip-green-background');
                                } else {
                                    cellElement.addClass('tip-red-background');
                                }
                              } else if ((options.data.specMin || options.data.specMin === 0) && !options.data.specMax) {
                                if ((options.data.measure >= options.data.specMin)) {
                                    cellElement.addClass('tip-green-background');
                                } else {
                                    cellElement.addClass('tip-red-background');
                                }
                            } else if ((options.data.specMax || options.data.specMax === 0) && !options.data.specMin) {
                                if ((options.data.measure <= options.data.specMax)) {
                                    cellElement.addClass('tip-green-background');
                                } else {
                                    cellElement.addClass('tip-red-background');
                                }
                            } else {
								cellElement.addClass('tip-yellow-background');
                            }
                        } else {
                            cellElement.addClass('tip-yellow-background');
                        }
                    }
                }
            },
            {
				"id":	'gtProcessToolCriteriaGrid11',
                "alignment":    "center",
                "dataField":    'attribute',
                "caption":      lang["ATTRIBUTE"],
                "lookup" : {
                    "dataSource": [
                        { "key": 'PASS', "value": 'PASS' },
                        { "key": 'FAIL', "value": 'FAIL' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                },
                "cellTemplate": function (container, options) {
                    let cellElement = $(container);
                    cellElement[0].innerText = options.data.attribute;
                    if (options.data.measurementType != "A") {
                        cellElement.addClass('readonly');
                    } else {
                        if (options.data.attribute == 'PASS') {
                            cellElement.addClass('tip-green-background');
                        } else if (options.data.attribute == 'FAIL') {
                            cellElement.addClass('tip-red-background');
                        } else {
                            cellElement.addClass('tip-yellow-background');
                        }
                    }
                }
            },
            {
				"id":	'gtProcessToolCriteriaGrid12',
                "alignment": "center",
                "dataField": 'actionCode',
                "caption":   lang["ACTION"],
                "lookup" : {
                    "dataSource": function (options) {
                        let dataSourceConfiguration = {
                            "store": self.actionList() ? self.actionList() : []
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'actionCode',
                    "displayExpr": 'actionCode'
                }
            },
            {
                "alignment": "center",
                "dataField": 'findingCode',
                "caption":   lang["FINDING"],
                "lookup" : {
                    "dataSource": function (options) {
                        let dataSourceConfiguration = {
                            "store": self.findingList() ? self.findingList() : []
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'findingCode',
                    "displayExpr": 'findingCode'
                },
            },
            {
                "alignment":    "center",
                "dataField":    'skillLevel',
                "caption":      lang["SKILL_LEVEL"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment": "center",
                "dataField": 'beforeCal',
                "caption":   lang["BEFORE"],
            },
            {
                "alignment": "center",
                "dataField": 'afterCal',
                "caption":   lang["AFTER"],
            },
            {
                "alignment": "center",
                "dataField": 'operationStatus',
                "caption":   lang["CRITERIA_STATUS"],
                "lookup" : {
                    "dataSource": function (options) {
                        return {
                            "store": self.domain.operationStatusList ? self.domain.operationStatusList : []
                        };
                    },
                    "valueExpr":   'statusCode',
                    "displayExpr": 'statusCode'
                },
            },
            {
                "alignment": "center",
                "dataField": 'passFail',
                "caption":   lang["PASS_FAIL"],
                "lookup" : {
                    "dataSource": [
                        { "key": 'P', "value": 'P' },
                        { "key": 'F', "value": 'F' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                },
            },
            {
                "alignment":    "center",
                "dataField":    'measurementReq',
                "caption":      lang["MEASUREMENT_REQUIRED_FIELD"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critRev',
                "caption":      lang["CRITERIA_REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critType',
                "caption":      lang["CRITERIA_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'dateModified',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'revision',
                "caption":      lang["REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'componentPartNumber',
                "caption":      lang["COMPONENT_PART_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'negativeTolerance',
                "caption":      lang["NEGATIVE_TOLERANCE"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.negativeTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.negativeTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'bilateralTolerance',
                "caption":      lang["BILETERAL_TOLERANCE"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.bilateralTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.bilateralTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'positiveTolerance',
                "caption":      lang["POSITIVE_TOLERANCE"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.positiveTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.positiveTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang["GDT"],
                "cellTemplate": function (cellElement, cellInfo) {
                    $(cellElement).append("<div>" + cellInfo.text + "</div>")
                        .css("font-family", "verisurfgdt");
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'gdtDescription',
                "caption":      lang["GDT_DESC"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang["COMPONENT_PART_NUMBER_DESCRIPTION"],
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // }
            ]
        return columns;
    }

    getGtToolUsageColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'gtProcessToolCriteriaGrid13',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["GTSN"],
                "dataField":    'gtsn'
            },
            {
				"id":	'gtProcessToolCriteriaGrid14',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["ASSET_NUMBER"],
                "dataField":    'toolNum'
            },
            {
				"id":	'gtProcessToolCriteriaGrid15',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["CRITERIA_CODE"],
                "dataField":    'critCode'
            },
            {
				"id":	'gtProcessToolCriteriaGrid16',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["CRITERIA_TYPE"],
                "dataField":    'critType'
            },
            {
				"id":	'gtProcessToolCriteriaGrid17',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["RECORDED_BY"],
                "dataField":    'loginid'
            },
            {
				"id":	'gtProcessToolCriteriaGrid18',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["DATE_RECORDED"],
                "dataField":    'dateUsed',
                "dataType":     'datetime'
            },
            {
				"id":	'gtProcessToolCriteriaGrid19',
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["BUSINESS_UNIT"],
                "dataField":    'businessUnit'
            }
        ]
        return columns;
    }

    getGtCriteriaColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'gtProcessToolCriteriaGrid20',
                "alignment":    "center",
                "dataField":    'critCode',
                "caption":      lang["CRITERIA_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid21',
                "alignment":    "center",
                "dataField":    'piece',
                "caption":      lang["PIECE"],
                "allowEditing": true,
            },
            {
				"id":	'gtProcessToolCriteriaGrid22',
                "alignment":    "center",
                "dataField":    'critType',
                "caption":      lang["CRITERIA_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid23',
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang["MIN"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": ( container, options ) => {
                    let cellElement = $(container);
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        cellElement[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        cellElement[0].innerText = options.data.specMin;
                    }
                }
            },
            {
				"id":	'gtProcessToolCriteriaGrid24',
                "alignment":    "center",
                "dataField":    'critDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid25',
                "alignment":    "center",
                "dataField":    'minimumNumberToolsRequired',
                "caption":      lang["MINIMUM_NUMBER_OF_TOOL_REQUIRED"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'gtProcessToolCriteriaGrid26',
                "alignment":    "center",
                "dataField":    'minimumDecimalPrecision',
                "caption":      lang["MINIMUM_DECIMAL_PRECISION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            }
        ]
        return columns;
    }

    getSkillLevelListByLoginId(params: SkillLevelListByLogInIdRequestDTO) {
        return this.angularDataService.getSkillLevelListByLoginId(params).pipe(
        map(response => response.body)
        );
    }

    gtProcessDeleteCritRow(params: DeleteGtProcessRowRequestDTO) {
        return this.angularDataService.gtProcessDeleteCritRow(params).pipe(
        map(response => response.body)
        );
    }

    saveGSkillOverride(params: SaveGSkillLevelOverrideRequestDTO) {
        return this.angularDataService.saveGSkillOverride(params).pipe(
            map(response => response.body)
        )
    }
}
