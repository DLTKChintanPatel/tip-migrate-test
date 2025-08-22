// LINT_TAG 8EA140E10C82ADA51FAECC7E0B2AA382EA24A78BA77C9205CBA29CA7E2C1DA98
'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SaveRiSubTierAssociationRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveRiSubTierAssociationRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TcCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model";
import { UpperLowerPartRevRequestDTO } from "src/sm_client/app/common/dataservice/dto/upperLowerPartRevRequestDTO.model";
import { TcBOMUpperRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpperRequestDTO.model";
import { TcGetLowerRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcGetLowerRequestDTO.model";
import { UserSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model";

@Injectable({
    providedIn: 'root',
  })
export class NonTraceableResultService {
    constructor(private angularDataService: AngularDataService) {
    }

    saveRiSubTierAssociation(params: SaveRiSubTierAssociationRequestDTO) {
        return this.angularDataService.saveRiSubTierAssociation(params).pipe(map(response => response.body));
    }

    getConfigurationForNonTraceableRI(params: TcGetLowerRequestDTO) {
        return this.angularDataService.getConfigurationForNonTraceableRI(params).pipe(map(response => response.body));
    }

    getUserPref(params: UserSettingsRequestDTO) {
        return this.angularDataService.getUserPref(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'ncnumber',
            "caption":   lang["NC_NUMBER"],
            "cellTemplate": "ncNumberViewTemplate"
        },
        {
            "alignment": 'center',
            "dataField": 'ncStatus',
            "caption":   lang["STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'ncQtyNc',
            "caption":   lang["QUANTITY"]
        },
        {
            "alignment": 'center',
            "dataField": 'modLinkFrom',
            "caption":   lang["LINKED_MODULE"]
        },
        ];
        return columns;
    }

    getConfigurationPartRev(params: UpperLowerPartRevRequestDTO) {
        return this.angularDataService.getConfigurationPartRev(params).pipe(map(response => response.body));
    }

    getTraceableBOMUpper(params: TcBOMUpperRequestDTO) {
        return this.angularDataService.getTraceableBOMUpper(params).pipe(map(response => response.body));
    }

    createTc(params: TcCreateRequestDTO) {
        return this.angularDataService.createTc(params).pipe(map(response => response.body));
    }

    getTccTop(self) {
        let tccTopView: TipQaUiElement[] = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "operationCode",
                "ngClickEvent":     self.openOperationFind.bind(self)
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "workOrder",
                "ngClickEvent":     self.openTccWorkOrderFind
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "partNumber",
                "ngClickEvent":     self.openTccPartFind
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle(self) {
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
                "displayLabelID": "RECEIVER_NUMBER",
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

    getTccBottom(self) {
        let tccBottomView = [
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

    getBomPartRevListColumns(lang) {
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

}
