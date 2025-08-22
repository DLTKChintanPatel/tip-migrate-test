import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { SiIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class SourceListService {

    constructor(private angularDataService: AngularDataService) {};

    querySIList(params: QueryRequestDTO) {
        return this.angularDataService.querySIList(params).pipe(
            map(response => response.body)
        )
    }

    getSiIdentificationData(params: any, lockRecord) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: SiIdentificationRequestDTO = {
            "risn":                     params.risn,
            "supplier":                 params.supplier,
            "siteCode":                 params.siteCode,
            "businessUnit":             userData.businessUnit,
            "masterBusinessUnit":       userData.masterBusinessUnit,
            "lotQty":                   params.lotQty,
            "whoModified":              userData.loginId,
            "poNumber":                 params.poNumber,
            "poLine":                   params.lineNumber,
            "partNumber":               params.partNumber,
            "manufacturer":             params.manufacturer,
            "inspStatus":               params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups":           userData.securityGroups,
            "lockRecord":               lockRecord

        };

        return this.angularDataService.getSiIdentiData(request).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'risn',
                "caption":   lang.RISN
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partOnHold',
                "caption":   lang.PART_ON_HOLD
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.PO_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'startedBy',
                "caption":   lang.STARTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'inspByName',
                "caption":   lang.INSPECTED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  "date",
                "caption":   lang.DATE_SOURCE_INSERTED
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  "date",
                "caption":   lang.DATE_INSP_STARTED
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  "date",
                "caption":   lang.DATE_MRP_NEEDED
            },
            {
                "alignment": 'center',
                "dataField": 'dateSourceInspDue',
                "dataType":  "date",
                "caption":   lang.DATE_SOURCE_INSPECTION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOpen',
                "caption":   lang.QUANTITY_OPEN
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRejected',
                "caption":   lang.QUANTITY_RTV
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDestroyed',
                "caption":   lang.QUANTITY_DESTROYED_IN_TEST
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'isSerialized',
                "caption":   lang.SERIALIZED_RECEIPT
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'reinspect',
                "caption":   lang.REINSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'mfgCageCode',
                "caption":   lang.MANUFACTURER_CAGE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang.COUNTRY_OF_ORIGIN
            },
        ];
        return columns;
    }

}