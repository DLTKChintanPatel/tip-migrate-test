'use strict';
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {IpTypeListService} from "./ipTypeList.service";
import {IpInspectDomain} from "../ipInspect.domain";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {NotificationService} from "src/sm_client/app/common/notification/notification.service";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import {IpInspectService} from "../ipInspect.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {IpType} from "src/sm_client/app/common/dataservice/domain/ipType.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
@Component({
    selector: 'ip-type-list',
    templateUrl: './ipTypeList.html',
    standalone: true,
    imports: [CommonModule,
        FormsModule,
        GridComponent],})
export class IpTypeList extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit{
    ipTypeListGridContainerUI:string;
    ipTypeListGridConfig:TipGridConfig<IpType>;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(public ipTypeListService: IpTypeListService, public notificationService: NotificationService, public ipInspectService: IpInspectService, public ipinspectdomain: IpInspectDomain, tipSharedService: TipSharedService, public ipTypeParamsDomain: IpTypeParamsDomain, protected router: Router) {
        super( 'ipTypeList', ipinspectdomain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService, router );

        this.ipTypeListService = ipTypeListService;

    }

    ngOnInit(): void {
        super.onInit();
        this.ipTypeListGridContainerUI = 'ipTypeListGridContainerUI';
        this.ipTypeListGridConfig = null;
        this.getIpTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

    }

    getIpTypeList () {
        if ( !this.domain.ipTypes || this.domain.ipTypes.length === 0 ) {
            this.ipTypeListService.getIpTypeList().subscribe( data => {
                if ( data.message ) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.domain.ipTypes = data.types;
                }
            } );
        }
        this.ipTypeListGridConfig = this.getIpTypeListGridConfigs();
    }

    getIpTypeListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig<IpType>(this.ipTypeListGridContainerUI);
        gridConfig.columns = this.ipTypeListService.getIpTypeListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.navigateToIdentificationTab( e.data );
            }
        };
        return gridConfig;
    }

    navigateToIdentificationTab ( typeData ) {
        this.domain.clear();
        this.domain.setIpType( typeData );
        this.domain.setIsStateFromIpUIConfig( true );
        this.navigateToIdentTab();
    }
}

