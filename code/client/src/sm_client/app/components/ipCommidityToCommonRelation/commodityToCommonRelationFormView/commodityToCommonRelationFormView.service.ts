// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpCommodityToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCommodityToCommonCritListRequestDTO.model';
import { IpCommodityToCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCommodityToCommonCritRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class CommodityToCommonCriteriaService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateIpCommToCommonCriteria(params: IpCommodityToCommonCritRequestDTO) {
        return this.angularDataService.saveOrUpdateIpCommToCommonCriteria(params);
    }

    saveMultipleIpCommToCommonCriteria(params: IpCommodityToCommonCritListRequestDTO) {
        return this.angularDataService.saveMultipleIpCommToCommonCriteria(params);
    }

    deleteIpCommToCommonCriteria(params: IpCommodityToCommonCritRequestDTO) {
        return this.angularDataService.deleteIpCommToCommonCriteria(params);
    }

    getIpCommodityToCommonCriteriaList(params: IpCommodityToCommonCritRequestDTO) {
        return this.angularDataService.getIpCommodityToCommonCriteriaList(params);
    }

    // getListGridColumns(lang: Map<string, string>) {
    //     let columns:TipGridColumn[] = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'critCode',
    //             "caption":   lang['COMMON_CRITERIA_CODE'],
    //             "cellTemplate": "commonCriteriaViewTemplate",
    //             "editCellTemplate": "commonCriteriaEditTemplate",
    //             "allowEditing": true,
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'description',
    //             "caption":   lang['DESCRIPTION'],
    //             "allowEditing": false
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'critCodeOrder',
    //             "allowEditing": true,
    //             "caption":      lang['DISPLAY_ORDER'],
    //             "cellTemplate": "displayOrderViewTemplate",
    //             "editCellTemplate": "displayOrderEditTemplate",
    //             "dataType": "number"
    //         },
    //         {
    //             "alignment":    'center',
    //             "dataField":    'operationCode',
    //             "allowEditing": true,
    //             "caption":      lang['OPERATION_CODE'],
    //             "cellTemplate": "operationCodeViewTemplate",
    //             "editCellTemplate": "operationCodeEditTemplate"
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'warehouse',
    //             "caption":   lang['WAREHOUSE'],
    //             "cellTemplate": "wareHouseViewTemplate",
    //             "editCellTemplate": "wareHouseEditTemplate",
    //             "allowEditing": true,
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'revisedBy',
    //             "caption":   lang['REVISED_BY'],
    //             "allowEditing": false
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'dateRevised',
    //             "dataType":  'date',
    //             "caption":   lang['DATE_REVISED'],
    //             "allowEditing": false
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'originatingBusinessUnit',
    //             "caption":   lang['ORIGINATING_BUSINESS_UNIT'],
    //             "allowEditing": false
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang['BUSINESS_UNIT'],
    //             "allowEditing": false
    //         },
    //     ];
    //     return columns;
    // }



    getListGridColumns(lang: Map<string, string>) {
        let columns:TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['COMMON_CRITERIA_CODE'],
                "cellTemplate": "commonCriteriaViewTemplate",
                "editCellTemplate": "commonCriteriaEditTemplate",
                "allowEditing": true,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang['DESCRIPTION'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                // "allowEditing": true,
                "caption":      lang['DISPLAY_ORDER'],
                "cellTemplate": "displayOrderViewTemplate",
                "editCellTemplate": "displayOrderEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "allowEditing": true,
                "caption":      lang['OPERATION_CODE'],
                "cellTemplate": "operationCodeViewTemplate",
                "editCellTemplate": "operationCodeEditTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang['WAREHOUSE'],
                "cellTemplate": "wareHouseViewTemplate",
                "editCellTemplate": "wareHouseEditTemplate",
                // "allowEditing": true,
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY'],
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'originatingBusinessUnit',
                "caption":   lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
                "allowEditing": false
            },
        ];
        return columns;
    }
}

