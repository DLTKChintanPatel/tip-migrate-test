// LINT_TAG 6606E838657D2536F04A462B8A7A899D4FF59F2C2426849B70B3AB726CC0EF66
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefectLocationQueryService } from './defectLocationQuery.service';
import { DefectLocationDomain } from '../defectLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { DefectLocationCommonController } from '../defectLocationCommon.controller';
import { DefectLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationListRequestDTO.model';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 

@Component({
	selector: 'defect-location-query',
	templateUrl: './defectLocationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ]
})
export class DefectLocationQuery extends DefectLocationCommonController implements OnInit, OnDestroy {
    defectLocationQueryService: DefectLocationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(defectLocationQueryService: DefectLocationQueryService, angularDataService: AngularDataService, 
        defectLocationDomain: DefectLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectLocationQuery", angularDataService, navigationService, defectLocationDomain, tipSharedService);
        
        this.defectLocationQueryService = defectLocationQueryService;
        this.angularDataService = angularDataService;
        this.domain = defectLocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.active = true;
        this.domain.userData = {
            usingChildren: false
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params: DefectLocationListRequestDTO = {
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "defectLocation": {
                "appliesToCa":    prepareCheckboxParams(this.domain.userData, "appliesToCa"),
                "appliesToIp":    prepareCheckboxParams(this.domain.userData, "appliesToIp"),
                "appliesToNc":    prepareCheckboxParams(this.domain.userData, "appliesToNc"),
                "appliesToRi":    prepareCheckboxParams(this.domain.userData, "appliesToRi"),
                "appliesToSfe":   prepareCheckboxParams(this.domain.userData, "appliesToSfe"),
                "defectLocation": this.domain.userData.defectLocation,
                "defectLocDesc":  this.domain.userData.defectLocDesc,
            },
            "queryLbu": this.domain.userData.usingChildren
        };
        this.defectLocationQueryService.getDefectLocationList( params )
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'getDefectLocationList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.defectRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
