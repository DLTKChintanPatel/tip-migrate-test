'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { RskTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTaskPlanListRequestDTO.model';
import { RskTaskPlanListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskTaskPlanListResponseDTO.model';
import { ValidationAssignToDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validationAssignToDataResponseDTO.model';
import { DmTaskCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/dmTaskCodeResponseDTO.model';
import { GTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model';
import { GTaskPLanTemplateListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model';
import { GTaskPlanTemplatesResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplatesResponseDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { RskTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTaskPlanSaveRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { RskTaskPlanComponent } from './rskTaskPlan.component';
import { FmeSaveMemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/fmeSaveMemoResponseDTO.model';
import { FmeSaveMemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeSaveMemoRequestDTO.model';
import { viewMoreViewLessFeature } from 'src/sm_client/app/utils/tipUtils';

@Injectable({
    providedIn: 'root',
})
export class RskTaskPlanService {
    constructor(public angularDataService: AngularDataService) {}

    validateAssignToData(params: NcBaseDTO): Observable<ValidationAssignToDataResponseDTO> {
        return this.angularDataService.validateAssignToData(params);
    }

    getRskTaskCodeList(params: GTaskCodeRequestDTO): Observable<DmTaskCodeResponseDTO> {
        return this.angularDataService.getDmTaskCodeList(params).pipe(map(response => response.body));
    }

    getRskTaskPlanTemplateList(params: GTaskPLanTemplateListRequestDTO): Observable<GTaskPlanTemplatesResponseDTO> {
        return this.angularDataService.getGTaskPlanTemplates(params);
    }

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    saveRskTaskPlans(params: RskTaskPlanSaveRequestDTO): Observable<RskTaskPlanListResponseDTO> {
        return this.angularDataService.saveRskTaskPlans(params).pipe(map(response => response.body));
    }

    fmeSaveMemo(params: FmeSaveMemoRequestDTO): Observable<FmeSaveMemoResponseDTO> {
        return this.angularDataService.fmeSaveMemo(params).pipe(map(response => response.body));
    }

    getRskTaskPlanList(params: RskTaskPlanListRequestDTO): Observable<RskTaskPlanListResponseDTO> {
        return this.angularDataService.getRskTaskPlanList(params).pipe(map(response => response.body));
    }

    sendTaskPlanAssignEmails(params: any): Observable<any> {
        return this.angularDataService.sendTaskPlanAssignEmails(params).pipe(map(response => response.body));
    }

    getTaskPlanRecordsForCaColumns(lang: Map<string, string>, self: RskTaskPlanComponent): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'risk',
                "caption":   lang['RISK'],
            },
            {
                "alignment": 'center',
                "dataField": 'ptAreasOfImp',
                "caption":   lang['POTENTIAL_AREAS_OF_IMPACT'],
            },
            {
                "alignment": 'center',
                "dataField": 'severity',
                "caption":   lang['SEVERITY'],
            },
            {
                "alignment": 'center',
                "dataField": 'likelihood',
                "caption":   lang['LIKELIHOOD'],
            },
            {
                "alignment":    'center',
                "dataField":    'riskImpact',
                "dataType":     'number',
                "caption":      lang['RISK_IMPACT'],
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio || options.data.riskRatio == 0) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        $(container).append(options.data.riskImpact ? options.data.riskImpact : '');
                    }
                }
            },
        ];
        return columns;
    }

    getRskTaskPlanGridColumns (lang: Map<string, string>, self: RskTaskPlanComponent): TipGridColumn[] {
        let severityList = [
            { "value": 'Acceptable', "label": lang['ACCEPTABLE'] },
            { "value": 'Tolerable', "label": lang['TOLERABLE'] },
            { "value": 'Undesirable', "label": lang['UNDESIRABLE'] },
            { "value": 'Intolerable', "label": lang['INTOLERABLE'] },
            { "value": '', "label": '' }
        ];
        let likelihoodList = [
            { "value": 'Rare', "label": lang['RARE'] },
            { "value": 'Improbable', "label": lang['IMPROBABLE'] },
            { "value": 'Possible', "label": lang['POSSIBLE'] },
            { "value": 'Probable', "label": lang['PROBABLE'] },
            { "value": '', "label": '' }
        ];
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'taskSequence',
                "dataType":     'number',
                "caption":      lang['LINE_NO'],
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'risk',
                "caption":            lang['RISK'],
                "width":              300,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    $(columnHeader).addClass("red-color");
                    $(columnHeader).append(`${lang['RISK']} *`);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'ptAreasOfImp',
                "caption":            lang['POTENTIAL_AREAS_OF_IMPACT'],
                "width":              300,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    $(columnHeader).addClass("red-color");
                    $(columnHeader).append(`${lang['POTENTIAL_AREAS_OF_IMPACT']} *`);
                },
                "lookup": {
                    "dataSource":  self.domain.potentialAreasOfImpactList,
                    "valueExpr":   "potAreaOfImpactName",
                    "displayExpr": "potAreaOfImpactName"
                }
            },
            {
                "alignment":          'center',
                "dataField":          'severity',
                "caption":            lang['SEVERITY'],
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    $(columnHeader).addClass("red-color");
                    $(columnHeader).append(`${lang['SEVERITY']} *`);
                },
                "lookup": {
                    "dataSource":  severityList,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment":          'center',
                "dataField":          'likelihood',
                "caption":            lang['LIKELIHOOD'],
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    $(columnHeader).addClass("red-color");
                    $(columnHeader).append(`${lang['LIKELIHOOD']} *`);
                },
                "lookup": {
                    "dataSource":  likelihoodList,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'riskImpact',
                "dataType":     'number',
                "caption":      lang['RISK_IMPACT'],
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio || options.data.riskRatio == 0) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        $(container).append(options.data.riskImpact ? options.data.riskImpact : '');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'riskRatio',
                "dataType":     'number',
                "caption":      lang['RISK_RATIO'],
                "allowEditing": false,
                "cellTemplate": (container, options) => {
                    if (options.data.riskRatio || options.data.riskRatio == 0) {
                        $(container).css('background-color', self.getRiskRatioColor(options.data.riskRatio));
                        $(container).append(options.data.riskRatio || options.data.riskRatio == 0 ? options.data.riskRatio : '');
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'reEvalRequired',
                "dataType":           'boolean',
                "caption":            lang['RE_EVALUATION_REQUIRED'],
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.reEvalRequired == 'T' || data.reEvalRequired == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":        'center',
                "dataField":        'owner',
                "caption":          lang['OWNER'],
                "cellTemplate":     'ownerViewTemplate',
                "editCellTemplate": 'ownerEditTemplate',
            },
            {
                "alignment": 'center',
                "caption":   lang['RECOMMENDED_ACTION'],
                "columns":   [
                    {
                        "alignment":          'center',
                        "dataField":          'caRequired',
                        "dataType":           'boolean',
                        "caption":            lang['CA_REQUIRED'],
                        "allowEditing":       self.isEditCaRequiredAllowed(),
                        "calculateCellValue": (data) => {
                            let cellvalue = (data.caRequired == 'T' || data.caRequired == true) ? true : false;
                            return cellvalue;
                        },
                        "setCellValue": function(rowData, value, currentRowData) {
                            let newValue = (value == true ? 'T' : 'F');
                            this.defaultSetCellValue(rowData, newValue, currentRowData);
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'caNumber',
                        "caption":      lang['CANUMBER'],
                        "allowEditing": false,
                        "width":        130
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'caStatus',
                        "caption":      lang['CA_STATUS'],
                        "allowEditing": false,
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'action',
                        "caption":      lang['ACTION'],
                        "width":        300,
                        "allowEditing": true
                    },
                    {
                        "alignment":        'center',
                        "dataField":        'assignTo',
                        "caption":          lang['ASSIGNED_TO'],
                        "cellTemplate":     'assignToViewTemplate',
                        "editCellTemplate": 'assignToEditTemplate',
                    },
                    {
                        "alignment": 'center',
                        "dataField": 'dateActionDue',
                        "caption":   lang['DATE_ACTION_DUE'],
                        "dataType":  "date"
                    },
                    {
                        "alignment": 'center',
                        "dataField": 'dateExtended',
                        "caption":   lang['DATE_EXTENDED'],
                        "dataType":  "date",
                        "setCellValue": function (rowData, value, currentRowData) {
                            rowData.isDateExtendedUpdated = true;
                            this.defaultSetCellValue(rowData, value, currentRowData);
                        }
                    },
                    {
                        "alignment":    'left',
                        "dataField":    'reasonDateExtended',
                        "caption":      lang["REASON_DATE_EXTENDED"],
                        "allowEditing": false,
                        "cellTemplate": function(container, options) {
                            viewMoreViewLessFeature(container, options, "reasonDateExtended", 20);
                        }
                    }
                ]
            },
            {
                "alignment": 'center',
                "caption":   lang['REEVALUATION'],
                "columns":   [
                    {
                        "alignment":          'center',
                        "dataField":          'reEvalSeverity',
                        "dataType":           'number',
                        "caption":            lang['SEVERITY'],
                        "allowEditing":       true,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            $(columnHeader).addClass("red-color");
                            $(columnHeader).append(`${lang['SEVERITY']} *`);
                        },
                        "lookup": {
                            "dataSource":  severityList,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":          'center',
                        "dataField":          'reEvalLikelihood',
                        "dataType":           'number',
                        "caption":            lang['LIKELIHOOD'],
                        "allowEditing":       true,
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            $(columnHeader).addClass("red-color");
                            $(columnHeader).append(`${lang['LIKELIHOOD']} *`);
                        },
                        "lookup": {
                            "dataSource":  likelihoodList,
                            "valueExpr":   "value",
                            "displayExpr": "label"
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalRiskImpact',
                        "caption":      lang['RISK_IMPACT'],
                        "allowEditing": true,
                        "cellTemplate": (container, options) => {
                            if (options.data.reEvalRiskRatio || options.data.reEvalRiskRatio == 0) {
                                $(container).css('background-color', self.getRiskRatioColor(options.data.reEvalRiskRatio));
                                $(container).append(options.data.reEvalRiskImpact ? options.data.reEvalRiskImpact : '');
                            }
                        }
                    },
                    {
                        "alignment":    'center',
                        "dataField":    'reEvalRiskRatio',
                        "dataType":     'number',
                        "caption":      lang['RISK_RATIO'],
                        "allowEditing": false,
                        "cellTemplate": (container, options) => {
                            if (options.data.reEvalRiskRatio || options.data.reEvalRiskRatio == 0) {
                                $(container).css('background-color', self.getRiskRatioColor(options.data.reEvalRiskRatio));
                                $(container).append(options.data.reEvalRiskRatio || options.data.reEvalRiskRatio == 0 ? options.data.reEvalRiskRatio : '');
                            }
                        },
                    },
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang['DATE_NEXT_ESCALATION_DUE'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang['LAST_ESC_LOGINID'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "caption":      lang['DATE_COMPLETED'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     "date"
            },
            {
                "alignment":    'center',
                "dataField":    'completedBy',
                "caption":      lang['COMPLETED_BY'],
                "cssClass":     'readonly',
                "allowEditing": false
            },
        ];
        return columns;
    }
}