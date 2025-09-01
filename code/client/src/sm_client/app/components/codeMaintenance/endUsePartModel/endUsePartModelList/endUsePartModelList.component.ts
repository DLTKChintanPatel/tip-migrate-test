'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EndUsePartModelListService } from './endUsePartModelList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { showModal, hideModal } from '../../../../utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
	selector: 'end-use-part-model-list',
	templateUrl: './endUsePartModelList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class EndUsePartModelList extends EndUsePartModelCommonController implements OnInit, OnDestroy, AfterViewInit {
    endUsePartModelListService: EndUsePartModelListService;
    endUsePartModelGridContainer: string;
    endUsePartModelListGridGenericName: string;
    endUsePartModelListData: GModelNumber[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    endUsePartModelGridConfig: TipGridConfig<any>;
    endUsePartModelGridHelper: GridHelper;
    endUsePartModelGridDataSource: any;
    massUpdateLoginIdFind : string;
    modelNumbers: string[];
    massUpLoginIdFrm: string;
    massUpLoginIdTo: string;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(endUsePartModelListService: EndUsePartModelListService, angularDataService: AngularDataService, endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("endUsePartModelList", angularDataService, navigationService, endUsePartModelDomain, tipSharedService, messageDialogBoxService);
        
        this.endUsePartModelListService = endUsePartModelListService;

        this.endUsePartModelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.END_USE_PART_MODEL_LIST_GRID_CONTAINER;
        this.endUsePartModelListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.END_USE_PART_MODEL_LIST_GRID_GENERIC_NAME;

        this.endUsePartModelListData = [];
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "END_USE_PART_MODEL_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.endUsePartModelGridHelper = new GridHelper(this.angularDataService, this.endUsePartModelGridContainer, this.endUsePartModelListGridGenericName, this.dataGrid.getGridInstance());
        this.endUsePartModelGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.endUsePartModelGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.endUsePartModelGridContainer);
        gridConfig.columns = this.endUsePartModelListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling.mode = 'infinite';
        gridConfig.selection = { "mode": 'multiple' };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.endUsePartModelGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.endUsePartModelGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.endUsePartModelGridDataSource.storeState(e.component, this.domain.setEndUsePartModelGridState.bind(this.domain));
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.endUsePartModel.endUsePartModelformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.endUsePartModelGridHelper.initGridStateStoring(this.domain.getEndUsePartModelGridState());
        gridConfig.toolbar = this.endUsePartModelGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }

    openLoginIdFindForm(massUpdateField: string): void {
        this.massUpdateLoginIdFind = massUpdateField;
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    loginIdFindFormGridClickOK(selectedRow: LoginIdFindFormEvent): void {
        if (selectedRow && selectedRow[0].loginId) {
            if (this.massUpdateLoginIdFind == "loginIdFrom") {
                this.massUpLoginIdFrm = selectedRow[0].loginId;
            } else {
                this.massUpLoginIdTo = selectedRow[0].loginId;
            }
        }
    }

    massUpdateClickOk(markConfirmed, recordsToBeSaved) {
        var dataGrid = this.domain.dataGrid.getGridInstance();
        this.modelNumbers = dataGrid.getSelectedRowsData().map(row => row.modelNumber);
        let params = {
            "modelNumbers":       this.modelNumbers,
            "loginIdFrm":         this.massUpLoginIdFrm,
            "loginIdTo":          this.massUpLoginIdTo,
            "businessUnit":       this.userData.businessUnit,
            "markConfirmed":      markConfirmed,
            "relationsToBeSaved": recordsToBeSaved
        };
        this.endUsePartModelListService.massUpdateEndUsePartModelLoginIdRel(params).subscribe(data => {
            if (data.message) {
                if (data.message == "YOU_ARE_ABOUT_TO_UPDATE_RECORDS_DO_YOU_WISH_TO_CONTINUE") {
                    let message = this.vari[0][data.message];
                    message = message.replace("%1%", data.numberOfRecordsToBeAffected);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.massUpdateClickOk(true, data.realationsToBeSaved);
                        }
                    });
                } else {
                    let message = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
            hideModal('#endUsePartModelMassUpdateModal');
        });
    }

    openMassUpdate() {
        this.massUpLoginIdFrm = "";
        this.massUpLoginIdTo = "";
        showModal('#endUsePartModelMassUpdateModal');
    }
}
