import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { GtPreventMaintenanceRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model";
import { GtIntervalRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtIntervalRequestDTO.model";
import { GtIntervalResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtIntervalResponseDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterPreventiveMaintenanceService {
    constructor(private angularDataService: AngularDataService) {}

    getgtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO) {
        return this.angularDataService.getgtMasterPreventiveMaintenance(params).pipe(
            map(res => res.body)
        );
    }
    
    listIntervalType(params: GtIntervalRequestDTO) {
        return this.angularDataService.listIntervalType(params).pipe(
            map(res => res.body)
        );
    }
    
    updateGtEscalationVoidDocument(params: GtPreventMaintenanceRequestDTO) {
        return this.angularDataService.updateGtEscalationVoidDocument(params).pipe(
            map(res => res.body)
        );
    }

    getListGridColumns(lang, thisScope): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'pmType',
                "caption":   lang.PM_TYPE,
                "lookup": {
                    "dataSource": () => {
                        let dataSourceConfiguration = {
                            "store": [ "New Article", "Weekly", "Monthly", "Quarterly", "Semi-Annual", "Annual", "Uses", "Interval" ]
                        };
                        return dataSourceConfiguration;
                    },
                }
            },
            {
                "alignment":    'center',
                "dataField":    'pmStatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PM_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'VNumber',
                "caption":   lang.SUPPLIER,
                "cellTemplate": 'supplierViewTemplate',
                "editCellTemplate": 'supplierEditTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE,
                "cellTemplate": 'procedureCodeViewTemplate',
                "editCellTemplate": 'procedureCodeEditTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'maintainedIntOrExt',
                "caption":   lang.MAINTAINED_INTERNAL_EXTERNAL,
                "lookup": {
                    "dataSource": () => {
                        let dataSourceConfiguration = {
                            "store": [ "I", "E" ]
                        };
                        return dataSourceConfiguration;
                    },
                }
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.CERTIFICATE_NO
            },
            {
                "alignment": 'center',
                "dataField": 'lastPmDate',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_MAINTAINED
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
            },
            {
                "alignment":    'center',
                "dataField":    'pmFrequency',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.USES_FREQUENCY,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.pmFrequency ? options.data.pmFrequency : '');
                    if (options.data.pmType != 'Uses') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'pmCalUses',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.USES_SINCE_LAST_PM,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.pmCalUses ? options.data.pmCalUses : '');
                    if (options.data.pmType != 'Uses') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },

            {
                "alignment":    'center',
                "dataField":    'pmTotalNumUses',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.TOTAL_PM_USES_TO_DATE,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.pmTotalNumUses ? options.data.pmTotalNumUses : '');
                    if (options.data.pmType != 'Uses') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'intervalType',
                "allowEditing": true,
                "caption":      lang.INTERVAL_TYPE,
                "lookup": {
                    "dataSource": () => {
                        let dataSourceConfiguration = {
                            "store": thisScope.intervalTypeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'intervalType',
                    "displayExpr": 'intervalType'
                },
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.intervalType ? options.data.intervalType : '');
                    if (options.data.pmType != 'Interval') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'intervalsQtyToDate',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.CURRENT_INTERVAL,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.intervalsQtyToDate ? options.data.intervalsQtyToDate : '');
                    if (options.data.pmType != 'Interval') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'pmLastIntervalCompleted',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.LAST_INTERVAL_COMPLETED,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.pmLastIntervalCompleted ? options.data.pmLastIntervalCompleted : '');
                    if (options.data.pmType != 'Interval') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'pmIntervalFrequency',
                "allowEditing": true,
                "dataType":     'number',
                "caption":      lang.INTERVAL_FREQUENCY,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.pmIntervalFrequency ? options.data.pmIntervalFrequency : '');
                    if (options.data.pmType != 'Interval') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'pmIntervalsDue',
                "allowEditing": false,
                "dataType":     'number',
                "caption":      lang.INTERVAL_DUE,
                "cellTemplate": (container, options) => {
                    $(container).append(options.data.pmIntervalFrequency && options.data.pmLastIntervalCompleted ? options.data.pmIntervalFrequency + options.data.pmLastIntervalCompleted : '');
                    if (options.data.pmType != 'Interval') {
                        $(container).addClass('tip-light-gray-background');
                    }
                }
            }

        ];
        return columns;
    }
}