import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ValidatePartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model';
import { ValidatePartNumberResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validatePartNumberResponseDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SmPartStatusService {
    constructor(public angularDataService: AngularDataService) {}

    validatePartNumber(params: ValidatePartNumberRequestDTO): Observable<ValidatePartNumberResponseDTO> {
        return this.angularDataService.validatePartNum(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, srSetup: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
                "alignment":    'center',
                "allowEditing": false,
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['COMMODITY_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['PART_SUPPLIER_STATUS'],
                "cellTemplate": (container, options) => {
                    container[0].innerText = options.data.supplierStatus ? options.data.supplierStatus : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'effectiveFrom',
                "dataType":     'date',
                "allowEditing": srSetup.partStatusEffectiveFrom  == "F" ? true : false,
                "caption":      lang['PART_STATUS_EFFECTIVE_FROM']
            },
            {
                "alignment":    'center',
                "dataField":    'effectiveTo',
                "dataType":     'date',
                "allowEditing": srSetup.partStatusEffectiveTo == "F" ? true : false,
                "caption":      lang['PART_STATUS_EFFECTIVE_TO']
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly',
                // "cellTemplate": (container, options) => {
                //     if (options.data.whoModified) {
                //         container.append(`${options.data.whoModified} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":       lang['DATE_REVISED']
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang['HOST_ORGANIZATION'],
                "cellTemplate": (container, options) => {
                    container[0].innerText = options.data.hostOrganization ? options.data.hostOrganization : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['BU']
            },
            {
                "alignment":          'center',
                "dataField":          'usesSubTierSuppliers',
                "dataType":           'boolean',
                "caption":            lang['USES_SUB_TIER_SUPPLIERS'],
                "calculateCellValue": (data) => {
                    let cellvalue = data.usesSubTierSuppliers == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            }

        ];
        return columns;
    }

    getSmTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang['SM_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['SM_TYPE_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang['TYPE_STYLE']
            },
            {
                "alignment": 'center',
                "dataField": 'smTypeClass',
                "caption":   lang['TYPE_CLASSIFICATION']
            }
        ];
        return columns;
    }
}