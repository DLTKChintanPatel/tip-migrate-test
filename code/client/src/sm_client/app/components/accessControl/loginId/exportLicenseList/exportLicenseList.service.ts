import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class ExportLicenseListService {

    constructor(private angularDataService: AngularDataService) {};

    getLoginIdExportLicenseList(params: BaseLoginIdRequestDTO){
        return this.angularDataService.getLoginIdExportLicenseList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang){
        let columns: TipGridColumn[] = [
            {
                alignment: 'center';
                dataField: 'exportLicense';
                caption: lang.EXPORT_LICENSE
            },
            {
                alignment: 'center';
                dataField: 'exportLicenseDesc';
                caption: lang.EXPORT_LICENSE_DESCRIPTION
            },
            {
                alignment: 'center';
                dataField: 'businessUnit';
                caption: lang.BUSINESS_UNIT
            }
       ];
       return columns;
    }
}