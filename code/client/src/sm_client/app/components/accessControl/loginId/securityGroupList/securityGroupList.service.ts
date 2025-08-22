import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LoginIdSecurityGroupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupListRequestDTO.model";
import { SaveLoginIdSecurityGroupRequest } from "src/sm_client/app/common/dataservice/dto/saveLoginIdSecurityGroupRequest.model";
import { SecurityGroupAllBusinessUnitsRequestDTO } from "src/sm_client/app/common/dataservice/dto/securityGroupAllBusinessUnitsRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class SecurityGroupListService {

    constructor(private angularDataService: AngularDataService) {};

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
        {
            "id":        'securityGroup',
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "id":        'securityDesc',
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "id":        'allowMaintainPublicGrids',
            "alignment": 'center',
            "dataField": 'allowMaintainPublicGrids',
            "caption":   lang.MANAGE_PUBLIC_GRID_SETTINGS,
            "dataType":  'boolean'
        },
        {
            "id":                 'primarySecGroup',
            "alignment":          'center',
            "dataField":          'primarySecGroup',
            "caption":            lang.PRIMARY_ITEM_MASTER_UI,
            "calculateCellValue": (data) => {
                let cellValue = (data.primarySecGroup == 'T') ? true : false;
                return cellValue;
            },
        },
        {
            "id":        'whoModified',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "id":        'dateModified',
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang.DATE_REVISED,
            "dataType":  'datetime'
        },
        {
            "id":        'licForViewOnlyAccess',
            "alignment": 'center',
            "dataField": 'licForViewOnlyAccess',
            "caption":   lang.LICENSED_FOR_VIEW_ONLY_ACCESS
        },
        ];
        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'allowAccess',
            "caption":   lang.ALLOW_ACCESS
        },
        {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        }
        ];
        return columns;
    }

    getAuditTrailGridColumns(lang) {
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateRevised',
            "caption":   lang.DATE_REVISED,
            "dataType":  'datetime'
        },
        {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'managePublicGridSettings',
            "caption":   lang.MANAGE_PUBLIC_GRID_SETTINGS
        },
        {
            "alignment":          'center',
            "dataField":          'primarySecGroup',
            "caption":            lang.PRIMARY_ITEM_MASTER_UI,
            "calculateCellValue": (data) => {
                let cellValue = (data.primarySecGroup == 'T') ? true : false;
                return cellValue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'recordStatus',
            "caption":   lang.RECORD_STATUS
        }
        ];
        return columns;
    }

    getSecurityGroupListData(params: LoginIdSecurityGroupListRequestDTO) {
        return this.angularDataService.getSecurityGroupListDataForLoginId(params).pipe(
            map(response => response.body)
        );
    }

    getAllBusinessUnitsData(params: SecurityGroupAllBusinessUnitsRequestDTO) {
        return this.angularDataService.getAllBusinessUnitsDataForSecurityGroup(params).pipe(
            map(response => response.body)
        );
    }

    getAuditTrailData(params: LoginIdSecurityGroupListRequestDTO) {
        return this.angularDataService.getAuditTrailDataForSecurityGroup(params).pipe(
            map(response => response.body)
        );
    }

    saveLoginIdSecurityGroupList(params: SaveLoginIdSecurityGroupRequest) {
        return this.angularDataService.saveLoginIdSecurityGroupListData(params).pipe(
            map(response => response.body)
        );
    }
}