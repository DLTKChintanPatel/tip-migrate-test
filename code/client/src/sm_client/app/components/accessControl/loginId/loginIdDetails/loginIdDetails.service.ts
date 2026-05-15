import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class LoginIdDetailsService {

    constructor(private angularDataService: AngularDataService) {};

    getCountryCodeColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'countryCode',
                "caption":   lang.COUNTRY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'countryName',
                "caption":   "Country Name"
            }
        ];
        return columns;
    }

    getMemoText ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemo( request ).pipe(
            map(response => response.body)
        );
    }

    getLoginIdData(params: LoginIdRequestDTO) {
        return this.angularDataService.getLoginIdData(params).pipe(
            map(response => response.body)
        );
    }

    clearFailedLoginCount(params: LoginIdRequestDTO) {
        return this.angularDataService.clearFailedLoginCount(params).pipe(
            map(response => response.body)
        );
    }

    getLoginIdCountryCodeAuditTrail(params: LoginIdRequestDTO) {
        return this.angularDataService.getLoginIdCountryCodeAuditTrail(params).pipe(
            map(response => response.body)
        );
    }

    getLoginIdAuditTrail(params: LoginIdRequestDTO) {
        return this.angularDataService.getLoginIdAuditTrail(params).pipe(
            map(response => response.body)
        );
    }

    getCountryCodeAuditTrailGridColumns(lang) {
        let columns: TipGridColumn[]  = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'countryCode',
                "caption":   lang.COUNTRY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'countryName',
                "caption":   lang.COUNTRY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];
        return columns;
    }

    getLoginIdAuditTrailGridColumns(lang) {
        let columns: TipGridColumn[]  = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'loginidAlias',
                "caption":   lang.LOGIN_ID_ALIAS
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "caption":   lang.FIRST_INITIAL
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.OFFICE_PHONE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang.OFFICE_PHONE_EXTENSION
            },
            {
                "alignment": 'center',
                "dataField": 'mobilePhone',
                "caption":   lang.MOBILE_PHONE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "caption":   lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'receiveAmEmail',
                "caption":   lang.RECEIVE_AM_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'receiveCaEmail',
                "caption":   lang.RECEIVE_CA_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'receiveChEmail',
                "caption":   lang.RECEIVE_CH_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'receiveNcEmail',
                "caption":   lang.RECEIVE_NC_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'receiveSprEmail',
                "caption":   lang.RECEIVE_SPR_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'receiveTmEmail',
                "caption":   lang.RECEIVE_TM_EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'failedLogins',
                "caption":   lang.FAILED_LOGIN_COUNT
            },
            {
                "alignment": 'center',
                "dataField": 'chgPwNextLogin',
                "caption":   lang.FORCE_CHANGE_NEXT_LOGIN
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'isTextRevised',
                "caption":   lang.TEXT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'rstatus',
                "caption":   lang.ACTIVE_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'passwordChged',
                "caption":   lang.IS_PASSWORD_CHANGED
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   lang.PERSONNEL_ID
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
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

    getAssociationGridColumns(lang) {
        var associationTypes = [
            { "dbValue": "BUYER", "dispValue": "BUYER" },
            { "dbValue": "ENGINEER", "dispValue": "ENGINEER" },
            { "dbValue": "PLANNER", "dispValue": "PLANNER" }
        ].sort((x, y) => x.dbValue.localeCompare(y.dbValue));

        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'associationType',
                "caption":   lang.ASSOCIATION_TYPE,
                "lookup":    {
                    "dataSource":  associationTypes,
                    "valueExpr":   "dbValue",
                    "displayExpr": "dispValue"
                }
            },
            {
                "alignment": 'center',
                "dataField": 'association',
                "caption":   lang.ASSOCIATION,
                "cssClass":  "uppercase",
                "setCellValue": function(rowData, value) {
                    rowData.association = value ? value.toUpperCase() : value;
                }
            }
        ];

        return columns;
    }

    getAssociationAuditTrailGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'association',
                "cssClass":  "uppercase",
                "caption":   lang.ASSOCIATION
            },
            {
                "alignment": 'center',
                "dataField": 'associationType',
                "caption":   lang.ASSOCIATION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];
        return columns;
    }

    getLoginIdAssociationAuditTrail(params: LoginIdRequestDTO) {
        return this.angularDataService.getLoginIdAssociationAuditTrail(params).pipe(
            map(response => response.body)
        );
    }

}