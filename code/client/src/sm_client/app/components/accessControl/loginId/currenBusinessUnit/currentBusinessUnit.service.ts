
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class CurrentBusinessUnitService {

    constructor(private angularDataService: AngularDataService) {};

    getLoginIdData(params) {
        return this.angularDataService.getLoginIdData(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText (params: MemoRequestDTO) {
        return this.angularDataService.getMemo( params ).pipe(
            map(response => response.body)
        );
    }

    getCurrentBusinessUnitAuditTrail(params: LoginIdRequestDTO) {
        return this.angularDataService.getCurrentBusinessUnitAuditTrail(params).pipe(
            map(response => response.body)
        );
    }

    getAllBusinessUnits(params: LoginIdRequestDTO) {
        return this.angularDataService.getAllBusinessUnits(params).pipe(
            map(response => response.body)
        );
    }

    getCurrentBusinessUnitAuditTrailGridColumns(lang){
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {            
                alignment: 'center',
                dataField: 'allowBuAccess',
                caption: lang.ACCESS_TO_CURRENT_BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'acTrace',
                caption: lang.SECURITY_ACCESS_TO_AC
            },
            {            
                alignment: 'center',
                dataField: 'caTrace',
                caption: lang.SECURITY_ACCESS_TO_CA
            },
            {            
                alignment: 'center',
                dataField: 'gtTrace',
                caption: lang.SECURITY_ACCESS_TO_GT
            },
            {            
                alignment: 'center',
                dataField: 'ncTrace',
                caption: lang.SECURITY_ACCESS_TO_NC
            },
            {            
                alignment: 'center',
                dataField: 'snTrace',
                caption: lang.SECURITY_ACCESS_TO_SN
            },
            {            
                alignment: 'center',
                dataField: 'srTrace',
                caption: lang.SECURITY_ACCESS_TO_SR
            },
            {            
                alignment: 'center',
                dataField: 'amTrace',
                caption: lang.SECURITY_ACCESS_TO_AM
            },
            {            
                alignment: 'center',
                dataField: 'chTrace',
                caption: lang.SECURITY_ACCESS_TO_CH
            },
            {            
                alignment: 'center',
                dataField: 'ipTrace',
                caption: lang.SECURITY_ACCESS_TO_IP
            },
            {            
                alignment: 'center',
                dataField: 'riTrace',
                caption: lang.SECURITY_ACCESS_TO_RI
            },
            {            
                alignment: 'center',
                dataField: 'spcTrace',
                caption: lang.SECURITY_ACCESS_TO_SPC
            },
            {            
                alignment: 'center',
                dataField: 'tmTrace',
                caption: lang.SECURITY_ACCESS_TO_TM
            },
            {            
                alignment: 'center',
                dataField: 'dmTrace',
                caption: lang.SECURITY_ACCESS_TO_DM
            },
            {            
                alignment: 'center',
                dataField: 'sqmTrace',
                caption: lang.SECURITY_ACCESS_TO_SQM
            },
            {            
                alignment: 'center',
                dataField: 'sfeTrace',
                caption: lang.SECURITY_ACCESS_TO_SFE
            },
            {            
                alignment: 'center',
                dataField: 'mdAccess',
                caption: lang.SECURITY_ACCESS_TO_MD
            },
            {            
                alignment: 'center',
                dataField: 'tcmAccess',
                caption: lang.SECURITY_ACCESS_TO_TCM
            },
            {            
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {            
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'restrictSupplier',
                caption: lang.RESTRICT_ACCESS_TO_SUPPLIER
            },
            {            
                alignment: 'center',
                dataField: 'restrictCustomer',
                caption: lang.RESTRICT_ACCESS_TO_CUSTOMER
            },
            {            
                alignment: 'center',
                dataField: 'pwRevalidTime',
                caption: lang.PASSWORD_REVALIDATION_TIME
            },
            {            
                alignment: 'center',
                dataField: 'showPartCost',
                caption: lang.SHOW_PART_COST_WHEN_VIEWING_A_SCREEN
            },
            {            
                alignment: 'center',
                dataField: 'printPartCost',
                caption: lang.SHOW_PART_COST_WHEN_PRINTING_A_REPORT
            },
            {            
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType !: 'date';
            },
            {            
                alignment: 'center',
                dataField: 'projectAccess',
                caption: lang.PROJECT_ACCESS
            },
            {            
                alignment: 'center',
                dataField: 'webAdministrator',
                caption: lang.UI_ADMINISTRATOR
            }
        ];
        return columns;
    }

    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = Number(hours) >= 12 ? ' pm' : ' am';

            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    getAllBusinessUnitGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                minWidth: 110
            },
            {            
                alignment: 'center',
                dataField: 'allowBuAccess',
                caption: lang.ALLOW_ACCESS,
                minWidth: 110
            },
            {            
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER,
                minWidth: 150
            },
            {            
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR,
                minWidth: 110
            },
            {            
                alignment: 'center',
                dataField: 'amTrace',
                caption: 'AM',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'caTrace',
                caption: 'CA',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'ipTrace',
                caption: 'IP',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'gtTrace',
                caption: 'GT',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'ncTrace',
                caption: 'NC',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'riTrace',
                caption: 'RI',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'snTrace',
                caption: 'SN',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'spcTrace',
                caption: 'SPC',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'srTrace',
                caption: 'SR',
                minWidth: 80
            },
            {            
                alignment: 'center',
                dataField: 'restrictSupplier',
                caption: lang.RESTRICT_SUPPLIER,
                minWidth: 120
            },
            {            
                alignment: 'center',
                dataField: 'showPartCost',
                caption: lang.SHOW_PART_COST,
                minWidth: 120
            },
            {            
                alignment: 'center',
                dataField: 'projectAccess',
                caption: lang.PROJECT_ACCESS,
                minWidth: 110
            },
            {            
                alignment: 'center',
                dataField: 'webAdministrator',
                caption: lang.UI_ADMINISTRATOR,
                minWidth: 120
            }
        ];
        return columns;
    }

}