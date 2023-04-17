// LINT_TAG 1BEF52B77F601A7895C6A9B859DC1038ECFB51BF029C8E97AE003381A790D69C
'use strict';
import $log from 'hlog';
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {IpTypeListService} from "./ipTypeList.service";
import {IpInspectDomain} from "../ipInspect.domain";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {NotificationService} from "../../../common/notification/notification.service";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import {IpInspectService} from "../ipInspect.service";
import {TipGridConfig} from "../../tipBasicComponents/grid/grid.types";
import {IpType} from "../../../common/dataservice/domain/ipType.model";
import {GridComponent} from "../../tipBasicComponents/grid/grid.component";
@Component({
    selector: 'ip-type-list',
    templateUrl: './ipTypeList.html'
})
export class IpTypeList extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit{
    ipTypeListGridContainerUI:string;
    ipTypeListGridConfig:TipGridConfig<IpType>;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor ( public ipTypeListService: IpTypeListService, public notificationService: NotificationService,
                  public ipInspectService: IpInspectService, public ipinspectdomain: IpInspectDomain, tipSharedService: TipSharedService, public ipTypeParamsDomain: IpTypeParamsDomain) {
        super( 'ipTypeList', ipinspectdomain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService, );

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
        if ( !this.domain.ipTypes ) {
            this.ipTypeListService.getIpTypeList().subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.tipSharedService.uiRouter.stateService.go( 'error', { "data": data.message } );
                } else {
                    this.domain.ipTypes = data.types;
                }
            } );
        }
        this.ipTypeListGridConfig = this.getIpTypeListGridConfigs();
    }

    getIpTypeListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig<IpType>(this.ipTypeListGridContainerUI);
        gridConfig.columns = this.ipTypeListService.getIpTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.navigateToIdentificationTab( e.data );
            }
        };
        return gridConfig;
    }

    navigateToIdentificationTab ( typeData ) {
        $log.info( 'navigateToIpIdentification', typeData );
        this.domain.clear();
        this.domain.setIpType( typeData );
        this.domain.setIsStateFromIpUIConfig( true );
        this.navigateToIdentTab();
    }
}


