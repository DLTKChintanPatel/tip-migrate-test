import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ViewDpmResultsDomain } from "../viewDpmResults.domain";
import { ViewDpmResultsIpRecordService } from "./viewDpmResultsIpRecord.service";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import * as lodash from 'lodash';
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { IpRecordsByDpmSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipRecordsByDpmSnRequestDTO.model";
import { IpRecord } from "src/sm_client/app/common/dataservice/domain/ipRecord.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

@Component({
    selector: 'view-dpm-results-ip-record',
    templateUrl: './viewDpmResultsIpRecord.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})

export class ViewDpmResultsIpRecord extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
    viewDpmResultsIpRecordService: ViewDpmResultsIpRecordService;
    angularDataService: AngularDataService;
    domain: ViewDpmResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    viewDpmResultsIpRecordGridContainer: string;
    viewDpmResultsIpRecordGenericName: string;
    viewDpmResultsIpRecord: IpRecord[];
    viewDpmResultsIpRecordGridConfig: TipGridConfig<IpRecord>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;

    constructor(viewDpmResultsIpRecordService: ViewDpmResultsIpRecordService, angularDataService: AngularDataService, viewDpmResultsDomain: ViewDpmResultsDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("viewDpmResultsIpRecord", angularDataService, navigationService, viewDpmResultsDomain, tipSharedService, router);
        this.viewDpmResultsIpRecordService = viewDpmResultsIpRecordService;
        this.angularDataService = angularDataService;
        this.domain = viewDpmResultsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.viewDpmResultsIpRecordGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.VIEW_DPM_RESULTS_IP_RECORD_LIST_GRID_CONTAINER;
        this.viewDpmResultsIpRecordGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.VIEW_DPM_RESULTS_IP_RECORD_LIST_GENERIC_NAME;
        this.viewDpmResultsIpRecord = [];
    }

    ngOnInit(): void {
        super.onInit();
        var self = this;
        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            // TODO: Fix hlog usage - $log.info("viewDpmResultsIpRecord tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () =>{
            self.loadListData();
        });
        this.loadListData();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.viewDpmResultsIpRecordGridContainer, this.viewDpmResultsIpRecordGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if ( this.vari ) {
            this.viewDpmResultsIpRecordGridConfig = this.listGetGridConfig();
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
                self.vari = self.angularDataService.returnLanguage();
                self.viewDpmResultsIpRecordGridConfig = self.listGetGridConfig();
            } );
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadListData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.dpmSn > 0) {
            let params: IpRecordsByDpmSnRequestDTO = {
                "dpmSn":        this.domain.currentSelectedRecord.dpmSn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.viewDpmResultsIpRecordService.getInspectionRecordsList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.viewDpmResultsIpRecord = data.ipRecordList || [];
                }
            });
        }
    }

    listGetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.viewDpmResultsIpRecordGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.viewDpmResultsIpRecordService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding': false,
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
