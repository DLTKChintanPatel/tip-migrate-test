import { ExtendedGMotd } from './../motd.domain';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MotdDomain } from "../motd.domain";
import { MotdCommonController } from "../motdCommon.controller";
import { MotdQueryService } from "./motdQuery.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'motd-query',
    templateUrl: './motdquery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule,
        TipDateFieldModule
    ],    
})

export class MotdQuery extends MotdCommonController implements OnInit, OnDestroy{
    motdQueryService: MotdQueryService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(motdQueryService: MotdQueryService, motdDomain: MotdDomain, tipSharedService: TipSharedService) {
    super("motdQuery", motdDomain, tipSharedService);
    this.motdQueryService = motdQueryService;
    this.angularDataService = tipSharedService.angularDataService;
    this.domain = motdDomain;
    this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

    }

    ngOnInit(): void {
        super.onInit();
        this.clearQuery();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.userData = {
            "motdTitle":       null,
            "expireDateFrom":  null,
            "expireDateTo":    null,
            "readEveryLogin":  undefined,
            "appliesToAc":     undefined,
            "appliesToCa":     undefined,
            "appliesToGt":     undefined,
            "appliesToIp":     undefined,
            "appliesToNc":     undefined,
            "appliesToRi":     undefined,
            "appliesToSn":     undefined,
            "appliesToSpc":    undefined,
            "appliesToSr":     undefined,
            "appliesToAm":     undefined,
            "appliesToCh":     undefined,
            "appliesToTm":     undefined,
            "appliesToDm":     undefined,
            "appliesToDmv":    undefined,
            "appliesToSpr":    undefined,
            "appliesToSfe":    undefined,
            "dmvUnrestricted": undefined,
            "toggledCheck":    true,
            "appliesToApq":    undefined,
            "appliesToRsk":    undefined,
            "appliesToFme":    undefined,
            "appliesToCm":     undefined,
        };
    }

    queryData() {
        let expireDateTo = null;
        let expireDateFrom = null;
        if (this.domain.userData.expireDateFrom) {
            expireDateFrom = dateToFrmtDate(this.domain.userData.expireDateFrom);
        }
        if (this.domain.userData.expireDateTo) {
            expireDateTo = dateToFrmtDate(this.domain.userData.expireDateTo);
        }

        let params = {
            "motdTitle":      this.domain.userData.motdTitle,
            "expireDateFrom": expireDateFrom,
            "expireDateTo":   expireDateTo,
            "businessUnit":   this.userData.businessUnit
        };

        this.convertBooleanQueryDataToString(params, this.domain.booleanFields, this.domain.booleanExtFields);

        this.motdQueryService.getMotdQueryResult( params ).subscribe( data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.motdList.map(row => {
                    let temp: ExtendedGMotd = row as ExtendedGMotd;
                    temp.expireDateValue = dateToFrmtDate(temp.expireDate);
                    this.convertStringToBoolean(temp, this.domain.booleanFields, this.domain.booleanExtFields);
                    return temp;
                });
                this.domain.originalGridData = modifiedData;
                this.navToTab('list');
                
            }
        } );
    }

    convertBooleanQueryDataToString(params, booleanFields, booleanExtFields) {
        booleanFields.forEach(dataField => {
            params[dataField] =  isNullOrUndefined(this.domain.userData[dataField]) ? null : (this.domain.userData[dataField] ? 'T' : 'F');
        });

        booleanExtFields.forEach(dataField => {
            params[dataField] =  isNullOrUndefined(this.domain.userData[dataField]) ? null : (this.domain.userData[dataField] ? 'T' : 'F');
        });
    }

    convertStringToBoolean(row,  booleanFields, booleanExtFields) {
        booleanFields.forEach(dataField => {
            row[dataField] = row[dataField] == 'T' ? true : false;
        });

        booleanExtFields.forEach(dataField => {
            row.gMotdExt[dataField] = row.gMotdExt[dataField] == 'T' ? true : false;
        });
    }

    checkAll() {
        this.domain.userData.appliesToAc = true;
        this.domain.userData.appliesToAm = true;
        this.domain.userData.appliesToCa = true;
        this.domain.userData.appliesToCh = true;
        this.domain.userData.appliesToDm = true;
        this.domain.userData.appliesToGt = true;
        this.domain.userData.appliesToIp = true;
        this.domain.userData.appliesToNc = true;
        this.domain.userData.appliesToRi = true;
        this.domain.userData.appliesToSn = true;
        this.domain.userData.appliesToSpc = true;
        this.domain.userData.appliesToSr = true;
        this.domain.userData.appliesToTm = true;
        this.domain.userData.appliesToSfe = true;
        this.domain.userData.appliesToApq = true;
        this.domain.userData.appliesToRsk = true;
        this.domain.userData.appliesToFme = true;
        this.domain.userData.appliesToCm = true;
        this.domain.userData.toggledCheck = false;
    }

    uncheckAll() {
        this.domain.userData.appliesToAc = false;
        this.domain.userData.appliesToAm = false;
        this.domain.userData.appliesToCa = false;
        this.domain.userData.appliesToCh = false;
        this.domain.userData.appliesToDm = false;
        this.domain.userData.appliesToGt = false;
        this.domain.userData.appliesToIp = false;
        this.domain.userData.appliesToNc = false;
        this.domain.userData.appliesToRi = false;
        this.domain.userData.appliesToSn = false;
        this.domain.userData.appliesToSpc = false;
        this.domain.userData.appliesToSr = false;
        this.domain.userData.appliesToTm = false;
        this.domain.userData.appliesToSfe = false;
        this.domain.userData.appliesToApq = false;
        this.domain.userData.appliesToRsk = false;
        this.domain.userData.appliesToCm = false;
        this.domain.userData.appliesToFme = false;
        this.domain.userData.toggledCheck = true;
    }

    dateChanged(dateField) {
        let checkDate = null;
        if (this.domain.userData && this.domain.userData[dateField]) {
            checkDate = new Date(this.domain.userData[dateField]);
        }
        if (checkDate && checkDate.getFullYear() > 1903) {
            if (this.domain.userData.expireDateFrom  && this.domain.userData.expireDateTo && this.domain.userData.expireDateFrom  > this.domain.userData.expireDateTo) {
                this.domain.userData[dateField] = null;
                let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
