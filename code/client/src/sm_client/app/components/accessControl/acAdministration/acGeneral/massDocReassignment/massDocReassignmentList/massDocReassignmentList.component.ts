'use strict';

import { ChangeDetectorRef, Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MassDocReassignmentListService } from './massDocReassignmentList.service';
import {MassDocReassignmentDomain, MassDocReassignmentDomainEventTypes} from '../massDocReassignment.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import {  GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MassDocumentReassignmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massDocumentReassignmentUpdateRequestDTO.model';
@Component({
	selector: 'mass-doc-reassignment-list',
	templateUrl: './massDocReassignmentList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    
  })
export class MassDocReassignmentList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    massDocReassignmentListService: MassDocReassignmentListService;
    domain: MassDocReassignmentDomain;
    angularDataService: AngularDataService;
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    warningMessageYesNo: string;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(massDocReassignmentListService: MassDocReassignmentListService, angularDataService: AngularDataService,
        massDocReassignmentDomain: MassDocReassignmentDomain,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("massDocReassignmentList", angularDataService, navigationService, massDocReassignmentDomain, tipSharedService, router);

        this.massDocReassignmentListService = massDocReassignmentListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_DOC_REASSIGNMENT_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MASS_DOC_REASSIGNMENT_GRID_GENERIC_NAME;

        this.domain = massDocReassignmentDomain;
        this.angularDataService = angularDataService;
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_CALL', () => {
            this.promptUpdateCall();
        });
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, MassDocReassignmentDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.massDocReassignmentListService.getListGridColumns(this.lang()), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));

            this.domain.dataGrid.getGridInstance().option('selection.allowSelectAll', true); 
            this.domain.dataGrid.getGridInstance().option('selection.mode', 'multiple');           
            this.domain.dataGrid.getGridInstance().option('selection.showCheckBoxesMode', 'always');

        // this.gridInfo.gridConfig.selection = { "mode": 'multiple' };
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    promptUpdateCall() {
        let selectedRowDataList = this.domain.originalGridData;
        if ((selectedRowDataList && selectedRowDataList.length > 0) && (this.domain.newAssignedTo || this.domain.newAuthor || this.domain.newSupervisor)) {
            this.warningMessageYesNo = this.domain.newSupervisor ? this.lang().REASSIGN_SUPERVISOR_WANING_MESSAGE : this.lang().REASSIGN_WANING_MESSAGE;
            this.listWarningMessageClickYes = this.performMassRecReassignment;
            // Bug 2665686: flush the message binding to the DOM before jQuery showModal() runs synchronously,
            // otherwise the first invocation opens the modal with an empty body (Angular CD has not yet ticked).
            this.cdr.detectChanges();
            showModal("#massDocReassignmentListWarningYesNoModal");
        } else {
            if (!selectedRowDataList || selectedRowDataList.length == 0) {
                this.warningMessage = this.lang().PLEASE_SELECT_ONE_OR_MORE_RECORDS_TO_PERFORM_AN_UPDATE;
                this.cdr.detectChanges();
                showModal("#massDocReassignmentListWarningModal");
            } else if (!this.domain.newAssignedTo && !this.domain.newAuthor && !this.domain.newSupervisor) {
                this.warningMessage = this.lang().CANNOT_REASSIGN_TO_A_BLANK_LOGINID_APPROVAL_GRP;
                this.cdr.detectChanges();
                showModal("#massDocReassignmentListWarningModal");
            }
        }
    }

    listWarningMessageClickOk() { }

    listWarningMessageClickCancel() { }

    listWarningMessageClickYes() { }

    performMassRecReassignment() {
        // This is a comment
        let selectedRowDataList = this.domain.dataGrid.getGridInstance().getSelectedRowsData();
        let params : MassDocumentReassignmentUpdateRequestDTO = {
            docList:       selectedRowDataList,
            newAssignedTo: this.domain.newAssignedTo,
            newAuthor:     this.domain.newAuthor,
            newSupervisor: this.domain.newSupervisor,
            businessUnit:  this.userData.businessUnit
        };
        let self = this;
        this.massDocReassignmentListService.updateMassRecReassignment(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                showModal("#massDocReassignmentListWarningModal");
            } else {
                if (data.docList) {
                    for (let i = 0;i < selectedRowDataList.length;i++) {
                        self.domain.originalGridData[self.domain.originalGridData.indexOf(selectedRowDataList[i])] = data.docList[i];
                    }
                    // let datagrid = getGridInstance(this.gridInfo.gridContainer);
                    this.domain.dataGrid.getGridInstance().refresh();
                    
                }
            }
        });
    }
}
