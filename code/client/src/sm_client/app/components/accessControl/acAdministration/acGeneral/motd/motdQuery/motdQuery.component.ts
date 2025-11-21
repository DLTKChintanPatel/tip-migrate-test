import { ExtendedGMotd } from './../motd.domain';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { MotdDomain } from "../motd.domain";
import { MotdCommonController } from "../motdCommon.controller";
import { MotdQueryService } from "./motdQuery.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'motd-query',
    templateUrl: './motdquery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipDateFieldModule,
        TipTrimSpaceModule
    ],    
})

export class MotdQuery extends MotdCommonController implements OnInit, OnDestroy{
    motdQueryService: MotdQueryService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(motdQueryService: MotdQueryService, motdDomain: MotdDomain, tipSharedService: TipSharedService, router: Router) {
    super("motdQuery", motdDomain, tipSharedService, router);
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
        this.domain.queryData = {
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
        if (this.domain.queryData.expireDateFrom) {
            expireDateFrom = dateToFrmtDate(this.domain.queryData.expireDateFrom);
        }
        if (this.domain.queryData.expireDateTo) {
            expireDateTo = dateToFrmtDate(this.domain.queryData.expireDateTo);
        }

        let params = {
            "motdTitle":      this.domain.queryData.motdTitle,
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
            params[dataField] =  isNullOrUndefined(this.domain.queryData[dataField]) ? null : (this.domain.queryData[dataField] ? 'T' : 'F');
        });

        booleanExtFields.forEach(dataField => {
            params[dataField] =  isNullOrUndefined(this.domain.queryData[dataField]) ? null : (this.domain.queryData[dataField] ? 'T' : 'F');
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
        this.domain.queryData.appliesToAc = true;
        this.domain.queryData.appliesToAm = true;
        this.domain.queryData.appliesToCa = true;
        this.domain.queryData.appliesToCh = true;
        this.domain.queryData.appliesToDm = true;
        this.domain.queryData.appliesToGt = true;
        this.domain.queryData.appliesToIp = true;
        this.domain.queryData.appliesToNc = true;
        this.domain.queryData.appliesToRi = true;
        this.domain.queryData.appliesToSn = true;
        this.domain.queryData.appliesToSpc = true;
        this.domain.queryData.appliesToSr = true;
        this.domain.queryData.appliesToTm = true;
        this.domain.queryData.appliesToSfe = true;
        this.domain.queryData.appliesToApq = true;
        this.domain.queryData.appliesToRsk = true;
        this.domain.queryData.appliesToFme = true;
        this.domain.queryData.appliesToCm = true;
        this.domain.queryData.toggledCheck = false;
    }

    uncheckAll() {
        this.domain.queryData.appliesToAc = false;
        this.domain.queryData.appliesToAm = false;
        this.domain.queryData.appliesToCa = false;
        this.domain.queryData.appliesToCh = false;
        this.domain.queryData.appliesToDm = false;
        this.domain.queryData.appliesToGt = false;
        this.domain.queryData.appliesToIp = false;
        this.domain.queryData.appliesToNc = false;
        this.domain.queryData.appliesToRi = false;
        this.domain.queryData.appliesToSn = false;
        this.domain.queryData.appliesToSpc = false;
        this.domain.queryData.appliesToSr = false;
        this.domain.queryData.appliesToTm = false;
        this.domain.queryData.appliesToSfe = false;
        this.domain.queryData.appliesToApq = false;
        this.domain.queryData.appliesToRsk = false;
        this.domain.queryData.appliesToCm = false;
        this.domain.queryData.appliesToFme = false;
        this.domain.queryData.toggledCheck = true;
    }

    dateChanged(dateField) {
        let checkDate = null;
        if (this.domain.queryData && this.domain.queryData[dateField]) {
            checkDate = new Date(this.domain.queryData[dateField]);
        }
        if (checkDate && checkDate.getFullYear() > 1903) {
            if (this.domain.queryData.expireDateFrom  && this.domain.queryData.expireDateTo && this.domain.queryData.expireDateFrom  > this.domain.queryData.expireDateTo) {
                this.domain.queryData[dateField] = null;
                let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
