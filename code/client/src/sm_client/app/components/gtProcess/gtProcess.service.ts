// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpResponse } from '@angular/common/http';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { GetAssetStatusListRequestDTO } from '../../common/dataservice/dto/getAssetStatusListRequestDTO.model';
import { GtPreventMaintenanceRequestDTO } from '../../common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { GtPreventMaintenanceResponseListDTO } from '../../common/dataservice/dto/gtPreventMaintenanceResponseListDTO.model';
import { GtProcessRequestDTO } from '../../common/dataservice/dto/gtProcessRequestDTO.model';
import { GtReverseRequestDTO } from '../../common/dataservice/dto/gtReverseRequestDTO.model';
import { GtTypeGetRequestDTO } from '../../common/dataservice/dto/gtTypeGetRequestDTO.model';
import { SaveUpdateGtProcessRequestDTO } from '../../common/dataservice/dto/saveUpdateGtProcessRequestDTO.model';
// RECONCILIATION: Import DTOs for selection validation
import { GtProcessSelectionValidationRequestDTO } from '../../common/dataservice/dto/gtProcessSelectionValidationRequestDTO.model';
import { GtProcessSelectionValidationResponseDTO } from '../../common/dataservice/dto/gtProcessSelectionValidationResponseDTO.model';
import { TipGridColumn } from '../tipBasicComponents/grid/grid.types';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { RecordLockingResponseDTO } from '../../common/dataservice/dto/recordLockingResponseDTO.model';


@Injectable({
  providedIn: 'root',
})

export class GtProcessService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getGtCriteriaColumns(lang: Map<string, string>) {
    // Add grid columns here
    let columns : Array<TipGridColumn> = [
        {
				"id":	'gtProcessGrid1',
            "alignment":    "center",
            "dataField":    'critCode',
            "caption":      lang["CRITERIA_CODE"],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
				"id":	'gtProcessGrid2',
            "alignment":    "center",
            "dataField":    'piece',
            "caption":      lang["PIECE"],
            "allowEditing": true,
        },
        {
				"id":	'gtProcessGrid3',
            "alignment":    "center",
            "dataField":    'critType',
            "caption":      lang["CRITERIA_TYPE"],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
				"id":	'gtProcessGrid4',
            "alignment":    "center",
            "dataField":    'specMin',
            "caption":      lang["MIN"],
            "allowEditing": false,
            "cssClass":     'readonly',
            "cellTemplate": function ( container, options ) {
                if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                    container[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                } else {
                    container[0].innerText = options.data.specMin;
                }
            }
        },
        {
				"id":	'gtProcessGrid5',
            "alignment":    "center",
            "dataField":    'critDesc',
            "caption":      lang["DESCRIPTION"],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
				"id":	'gtProcessGrid6',
            "alignment":    "center",
            "dataField":    'measurementType',
            "caption":      lang["AV_TYPE"],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
				"id":	'gtProcessGrid7',
            "alignment":    "center",
            "dataField":    'minimumNumberToolsRequired',
            "caption":      lang["MINIMUM_NUMBER_OF_TOOL_REQUIRED"],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        {
				"id":	'gtProcessGrid8',
            "alignment":    "center",
            "dataField":    'minimumDecimalPrecision',
            "caption":      lang["MINIMUM_DECIMAL_PRECISION"],
            "allowEditing": false,
            "cssClass":     'readonly',
        },
        ]
        return columns;
    }

    getProcedureListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'gtProcessGrid9',
                "alignment": "center",
                "dataField": 'pmType',
                "caption":   lang["PM_TYPE"]
            },
            {
				"id":	'gtProcessGrid10',
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang["PROCEDURE_CODE"]
            },
            {
				"id":	'gtProcessGrid11',
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang["DATE_NEXT_PM_DUE"]
            },
            {
				"id":	'gtProcessGrid12',
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang["INTERVAL_TYPE"]
            },
            {
				"id":	'gtProcessGrid13',
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang["CURRENT_INTERVAL"]
            },
            {
				"id":	'gtProcessGrid14',
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang["LAST_INTERVAL_COMPLETED"]
            },
            {
				"id":	'gtProcessGrid15',
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang["INTERVAL_FREQUENCY"]
            },
            {
				"id":	'gtProcessGrid16',
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang["INTERVAL_DUE"]
            }
        ];
        return columns;
    }

    getGtType(params: GtTypeGetRequestDTO) {
        return this.angularDataService.getGtType(params).pipe(
        map(response => response.body)
        );
    }

    getAssetStatusList(params: GetAssetStatusListRequestDTO) {
        return this.angularDataService.getAssetStatusList(params);
    }

    saveUpdateGtProcess(params: SaveUpdateGtProcessRequestDTO) {
        return this.angularDataService.saveUpdateGtProcess(params).pipe(
        map(response => response.body)
        );
    }

    // RECONCILIATION: Validate GT Process selections against current query criteria
    validateGtProcessSelections(params: GtProcessSelectionValidationRequestDTO): Observable<GtProcessSelectionValidationResponseDTO> {
        return this.angularDataService.validateGtProcessSelections(params).pipe(
            map((response: HttpResponse<GtProcessSelectionValidationResponseDTO>) => response.body)
        );
    }

    getgtProcessData(params: GtProcessRequestDTO) {
        return this.angularDataService.getgtProcessData(params).pipe(
        map(response => response.body)
        );
    }

    getgtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO): Observable<GtPreventMaintenanceResponseListDTO> {
        return this.angularDataService.getgtMasterPreventiveMaintenance(params)
            .pipe(map(result => result.body));
    }

    reverseCalibrationRecord(params: GtReverseRequestDTO) {
        return this.angularDataService.reverseCalibrationRecord(params)
            .pipe(map(result => result.body));
    }

    lockGtRecord(params: RecordLockingRequestDTO): Observable<RecordLockingResponseDTO> {
        return this.angularDataService.lockRecord(params)
            .pipe(map(response => response.body));
    }
}
