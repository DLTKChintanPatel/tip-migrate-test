import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";
import { DeleteLoginIdSupplierAccessRequestDTO } from "src/sm_client/app/common/dataservice/dto/deleteLoginIdSupplierAccessRequestDTO.model";
import { LoginIdSupplierAccessAllBusinessUnitsRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessAllBusinessUnitsRequestDTO.model";
import { LoginIdSupplierAccessDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessDTO.model";
import { LoginIdSupplierAccessHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSupplierAccessHistoryRequestDTO.model";
import { SaveOrUpdateLoginIdSupplierAccessRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateLoginIdSupplierAccessRequestDTO.model";
import { SetDefaultLoginIdSupplierAccessRequestDTO } from "src/sm_client/app/common/dataservice/dto/setDefaultLoginIdSupplierAccessRequestDTO.model";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class LoginIdSupplierAccessService {

    constructor(private angularDataService: AngularDataService) {};

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "id":                 'isDefault',
                "alignment":          'center',
                "dataField":          'isDefault',
                "caption":            lang.DEFAULT,
                "allowEditing":       false,
                "calculateCellValue": data => data.isDefault === 'T'
            },
            {
                "id":           'supplier',
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang.SUPPLIER,
                "allowEditing": false
            },
            {
                "id":           'supplierName',
                "alignment":    'center',
                "dataField":    'supplierName',
                "caption":      lang.SUPPLIER_NAME,
                "allowEditing": false
            },
            {
                "id":           'whoModified',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "id":                 'dateModified',
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "calculateCellValue": data => dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            }
        ];

        return columns;
    }

    getHistoryGridColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "calculateCellValue": data => dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];

        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'allowBuAccess',
                "caption":   lang.ALLOW_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
           
        ];

        return columns;
    }

    getLoginIdSupplierAccess(params: BaseLoginIdRequestDTO) {
        return this.angularDataService
            .getLoginIdSupplierAccess(params)
            .pipe(
                map(response => response.body)
            );
    }

    getLoginIdSupplierAccessAuditTrail(params: LoginIdSupplierAccessHistoryRequestDTO) {
        return this.angularDataService
            .getLoginIdSupplierAccessAuditTrail(params)
            .pipe(
                map(response => response.body)
            );
    }

    getLoginIdSupplierAccessAllBusinessUnits(params: LoginIdSupplierAccessAllBusinessUnitsRequestDTO) {
        return this.angularDataService
            .getLoginIdSupplierAccessAllBusinessUnits(params)
            .pipe(
                map(response => response.body)
            );
    }

    addSupplierAccess(newSupplierAccessList: LoginIdSupplierAccessDTO[], loginId: string) {
        const promises = newSupplierAccessList.map(supplierAccess => {
            return firstValueFrom(this.angularDataService.addLoginIdSupplierAccess({
                "loginId":      loginId,
                "supplier":     supplierAccess.supplier,
                "siteCode":     supplierAccess.siteCode,
                "isDefault":    supplierAccess.isDefault
            }).pipe( map(response => response.body)));
        });

        return Promise.all(promises);
    }

    deleteSupplierAccess(deletedSupplierAccessList: LoginIdSupplierAccessDTO[]) {
        const promises = deletedSupplierAccessList.map(supplierAccess => {
            return firstValueFrom(this.angularDataService.deleteLoginIdSupplierAccess({
                "acIdSupplierRelPk": supplierAccess.acIdSupplierRelPk
            }).pipe( map(response => response.body)));
        });

        return Promise.all(promises);
    }

    setDefaultLoginIdSupplierAccess(currentDefaultSupplierData: SetDefaultLoginIdSupplierAccessRequestDTO) {
        return this.angularDataService.setDefaultLoginIdSupplierAccess(currentDefaultSupplierData).pipe(
            map(response => response.body)
        );
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

}