// LINT_TAG 3D997E9C9F392BB64B10972D68C0D60969881F8B8A6450A792D1BC9218312D05
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {PartGroupToCommonQueryService} from './partGroupToCommonQuery.service';
import {PartGroupToCommonRelationDomain} from '../partGroupToCommonRelation.domain';
import MessageDialogBoxService from './../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from './../../../components/common/enums-angular';
import { GetPartGroupForAMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GetPartGroupForAMRequestDTO.model';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { GPartGroup } from 'src/sm_client/app/common/dataservice/domain/gPartGroup.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'part-group-to-common-query',
	templateUrl: './partGroupToCommonQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, PartGroupFindFormComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
  })
export class PartGroupToCommonQuery extends BaseComponentController implements OnInit, OnDestroy {
    partGroupToCommonQueryService : PartGroupToCommonQueryService;
    angularDataService : AngularDataService;
    vari : any[];
    domain : PartGroupToCommonRelationDomain;
    messageDialogBoxService : MessageDialogBoxService;
    navigationService : NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(e);
    }

    constructor ( partGroupToCommonQueryService : PartGroupToCommonQueryService, angularDataService : AngularDataService, partGroupToCommonRelationDomain : PartGroupToCommonRelationDomain,messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService ) {
        super( 'partGroupToCommonQuery', angularDataService, navigationService,  partGroupToCommonRelationDomain, tipSharedService );
       
        this.partGroupToCommonQueryService = partGroupToCommonQueryService;
        this.angularDataService = angularDataService;
        this.domain = partGroupToCommonRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;       
    }

    performQuery () {

        let params : GetPartGroupForAMRequestDTO = {
            "description":   this.domain.queryData.partGroupDesc,
            "partGroup":     this.domain.queryData.partGroup ? this.domain.queryData.partGroup.toUpperCase() : this.domain.queryData.partGroup,
            "queryLbu":      this.domain.queryData.usingChildren
        };
      
        this.partGroupToCommonQueryService.findPartGroupList( params ).subscribe( data =>{
            if ( data?.message ) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = lodash.get(data, 'partGroupList', []);
               // this.domain.firstLoad = true;
                this.domain.currentSelectedPartGroupRecord = {};
                this.domain.currentRecordIndex = 0;
                //how to naviagte to list here 
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
               // this.navigationService.goToState( "app.partgrouptocommonrelation.partgrouptocommonlist" );
            }
        } );
    }
    clear () {
        //queryData declaration???
        //this.domain.queryData = {};
        this.domain.usingChildren = false;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openPartGroupFindForm() {
        this.partGroupFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partGroupFindFormGridClickOK(selectedRows: GPartGroup[]): void {
        if (selectedRows && selectedRows[0].partGroup) {
            this.domain.queryData.partGroup = selectedRows[0].partGroup;
        }
    }

}

