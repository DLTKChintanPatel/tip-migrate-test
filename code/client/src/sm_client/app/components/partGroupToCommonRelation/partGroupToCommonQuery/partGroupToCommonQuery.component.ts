// LINT_TAG 3D997E9C9F392BB64B10972D68C0D60969881F8B8A6450A792D1BC9218312D05
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import lodash from 'lodash';
import {UIRouter} from '@uirouter/angular';
import {PartGroupToCommonQueryService} from './partGroupToCommonQuery.service';
import {PartGroupToCommonRelationDomain} from '../partGroupToCommonRelation.domain';
import MessageDialogBoxService from './../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from './../../../components/common/enums-angular';
import { GetPartGroupForAMRequestDTO } from '../../../common/dataservice/dto/GetPartGroupForAMRequestDTO.model';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from './../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'part-group-to-common-query',
	templateUrl: './partGroupToCommonQuery.html'
  })
export class PartGroupToCommonQuery extends BaseComponentController implements OnInit, OnDestroy {
    partGroupToCommonQueryService : PartGroupToCommonQueryService;
    angularDataService : AngularDataService;
    vari : any[];
    domain : PartGroupToCommonRelationDomain;
    messageDialogBoxService : MessageDialogBoxService;
    uiRouter : UIRouter;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor ( partGroupToCommonQueryService : PartGroupToCommonQueryService, angularDataService : AngularDataService, partGroupToCommonRelationDomain : PartGroupToCommonRelationDomain,messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService ) {
        //super("auditObjectiveCommentsQuery", angularDataService, uiRouter, auditObjectiveCommentsDomain, tipSharedService);
        super( 'partGroupToCommonQuery', angularDataService, uiRouter,  partGroupToCommonRelationDomain, tipSharedService );
       
        this.partGroupToCommonQueryService = partGroupToCommonQueryService;
        this.angularDataService = angularDataService;
        this.domain = partGroupToCommonRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
        // this.warningMessage = "";
        //What to do with accessType?
        // if ($stateParams && $stateParams.accessType) {
        //     this.domain.accessType = $stateParams.accessType;
        // }
       
    }

   
    performQuery () {

        let params : GetPartGroupForAMRequestDTO = {
            "description":   this.domain.queryObject.partGroupDesc,
            "partGroup":     this.domain.queryObject.partGroup ? this.domain.queryObject.partGroup.toUpperCase() : this.domain.queryObject.partGroup,
            "queryLbu":      this.domain.usingChildren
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
               // this.$state.go( "app.partgrouptocommonrelation.partgrouptocommonlist" );
            }
        } );
    }
    clear () {
        //queryObject declaration???
        //this.domain.queryObject = {};
        this.domain.usingChildren = false;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


}

