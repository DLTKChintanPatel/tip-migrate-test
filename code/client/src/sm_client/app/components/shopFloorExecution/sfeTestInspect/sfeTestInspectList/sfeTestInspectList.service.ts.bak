import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SaveDataClockOnClockOffRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveDataClockOnClockOffRequestDTO.model";
import { TestInspectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/testInspectListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SfeTestInspectListService {
    constructor(private angularDataService: AngularDataService) {}

    getTestInspectionListing(parms: TestInspectListRequestDTO) {
        return this.angularDataService.getTestInspectList(parms).pipe(map(response => response.body));
    }

    saveClockOnClockOffData(parms: SaveDataClockOnClockOffRequestDTO) {
        return this.angularDataService.saveClockOnClockOffData(parms);
    }

    getSfeClockState() {
        return this.angularDataService.getSfeClockState();
    }

    getTestInspectListColumns(lang: Map<string,string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'serialnum',
                "caption":   lang['SERIAL_NUMBER'],
                // visible: isSerailized
            }, {
                "alignment": "center",
                "dataField": 'snsn',
                "caption":   lang['SEQUENCE_NUMBER'],
            }, {
                "alignment": "center",
                "dataField": 'dateCodeQuantity',
                "caption":   lang['INSPECTION_QTY'],
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "caption":   lang['DEFECT_QTY'],
            }, {
                "alignment": "center",
                "dataField": 'defectnum',
                "caption":   lang['DEFECT_CODE'],
            }, {
                "alignment": "center",
                "dataField": 'retestInsp',
                "caption":   lang['REINSPECTION'],
                "dataType":  'boolean'
            }, {
                "alignment": "center",
                "dataField": 'operation',
                "caption":   lang['OPERATION_CODE'],
            }, {
                "alignment": "center",
                "dataField": 'stepOrder',
                "caption":   lang['OPERATION']
            }, {
                "alignment": "center",
                "dataField": 'stepOrderSub',
                "caption":   lang['SUB_STEP_ORDER']
            }, {
                "alignment": "center",
                "dataField": 'opdatetime',
                "caption":   lang['DATE_COMPLETED'],
                "dataType":  "datetime",
            }, {
                "alignment": "center",
                "dataField": 'operator',
                "caption":   lang['COMPLETED_BY'],
                "cellTemplate": "operatorViewTemplate"
            }
        ];

        return columns;
    }
}
