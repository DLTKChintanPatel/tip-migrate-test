// LINT_TAG F85C90F9A3DD57D3CEA1AD617D3B6B0EC0FD55655372CC5CCBACE432AB14878C
'use strict';
import CheckOutTransactionController from '../checkOutTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import { openWorkOrderFindForm } from '../../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';
import { openWorkCenterFindForm } from '../../../../../common/workCenterFind/workCenterFind.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, gridSelectAll } from './../../../../../grid/grid.controller';
import { downloadFileFromServer } from '../../../../../common/downloadFile/downloadFile.controller';
import GridController from './../../../../../grid/grid.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CheckOutTransactionCommonController } from '../checkOutTransactionCommon.controller';
import { CheckOutTransactionService } from '../checkOutTransaction.service';
import { CheckOutTransactionDomain, OriginalTreeListDataInterface } from '../checkOutTransaction.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import RestServiceProvider from 'src/sm_client/app/common/dataservice/restServiceProvider';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { OutByEmployeeService } from './outByEmployee.service';
import dxTreeList from 'devextreme/ui/tree_list';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { GetToolsForLabelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getToolsForLabelRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { SaveLabelDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model';
import { GtTransactionOutCvsDTO } from 'src/sm_client/app/common/dataservice/dto/gtTransactionOutCvsDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';

@Component({
    selector: 'out-by-employee',
    templateUrl: './outByEmployee.html',
})
export class OutByEmployeeComponent extends CheckOutTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxAngularService;
    restService: RestServiceProvider;
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    employeeCheckedOutGridContainer: string;
    printSelection: string;
    employeeCheckedOutGridConfig: TipGridConfig<any>;
    gridListComponent: GridComponent;
    API_BASE_URL: string;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;

    @ViewChild("checkOutEmployeeCommentsContainer") checkOutCommentsHtmlEditorComponent: DxHtmlEditorComponent;

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(component: FactoryFindFormComponent) {
        this.factoryFindFormComponent.componentSetter(component);
    }
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(component: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(component);
    }
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(component: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(component);
    }
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(component: ContractFindFormComponent) {
        this.contractFindFormComponent.componentSetter(component);
    }
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(component: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(component);
    }
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(component: ProgramFindFormComponent) {
        this.programFindFormComponent.componentSetter(component);
    }
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(component: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(component);
    }

    constructor(public checkOutTransactionService: CheckOutTransactionService, public outByEmployeeService: OutByEmployeeService,
        public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super("OutByEmployee", checkOutTransactionService, domain, tipSharedService);

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;
        // this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_OUT_BY_EMPLOYEE_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.domain.treeNodesByToolNum = new Map<string, OriginalTreeListDataInterface>();
        this.domain.childList = new Map<string, OriginalTreeListDataInterface[]>();
        this.domain.visited = new Map<string, boolean>();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutByEmployee";
        this.domain.outByEmployeeInfo = {};
        this.domain.employeeCheckedOutTempList = [];
        this.domain.outByEmployeeInfo.dateTaken = dateToFrmtDate(this.domain.transactionDate);
        this.domain.outByEmployeeInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.employeeCheckedOutGridContainer = 'employeeCheckedOutGridContainer';
        this.printSelection = "A";

        this.subscribeToEventQueueService(this.domain, 'DATE_OF_EXPECTED_RETURN', () => {
            this.domain.outByEmployeeInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDate(this.domain.dateOfExpectedReturn) : null;
        });

        this.subscribeToEventQueueService(this.domain, 'GT_TRANSACTION_PRINT_LABELS', () => {
            this.togglePrintOutLabels();
        })
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.treeListComponent = this.treeListComponent;
        this.loadTreeList();
        this.setEditorConfig();
    }

    // loadAssetStatus() {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     this.dataService.getAssetStatusList(params).then(data => {
    //         if (data.data.message) {
    //             this.showWarningMessage(data.data.message);
    //         } else {
    //             this.assetStatusList = data.data.statusList ? data.data.statusList : [];
    //             this.assetStatusList = this.assetStatusList.map(row => row.gtStatusCode).sort();
    //         }
    //     });
    // }

    loadTreeList(): void {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.outByEmployeeService.getTreeListColumns(this.vari[0]));
    }

    saveChanges(): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let gridRow: OriginalTreeListDataInterface = treeList.getNodeByKey(this.currentSelectedRecord.toolNum /* TODO: check if the key is toolNum or not */).data;

        // gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        // gridRow.location = this.currentSelectedRecord.location;

        // gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        // gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        // gridRow.priority = this.currentSelectedRecord.priority;
        // gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
    }

    openFactoryFindFormModal(): void {
        // openFactoryFindForm(this);
        this.factoryFindFormComponent.loadComponent().then(component => {
            component.showFindForm(/* 'GT', false */);
        });
    }

    factoryFindFormGridClickOK(data: FactoryFindFormEvent): void {
        if (data && data[0].factoryCode) {
            this.domain.outByEmployeeInfo.factoryCode = data[0].factoryCode;
            // this.recordIsEdited();
        }
        // hideModal('#factoryQuery');
    }
    factoryFindFormClickCancel(): void {
        hideModal('#factoryQuery');
    }

    openLocationFindFormModal(): void {
        showModal('#locationQuery');
        let lookupParams: any = {
            "moduleType": "GT"
        };
        // openLocationFindForm(this, lookupParams, false);
        this.locationFindFormComponent.loadComponent().then(component => {
            component.showFindForm(lookupParams, false);
        });
    }

    locationFindFormGridClickOK ( rows: LocationFindFormEvent ): void {
        hideModal('#locationQuery');
        if (rows && rows[0].locateCode) {
            this.domain.outByEmployeeInfo.locationCode = rows[0].locateCode;
        }
    }

    openProjectFindFormModal(): void {
        showModal('#projectQuery');
        // openProjectFindForm(this);
        this.projectFindFormComponent.loadComponent().then(component => {
            component.showFindForm({}, false);
        })
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent): void {
        hideModal('#projectQuery');
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.outByEmployeeInfo.project = selectedRows[0].project;
            this.domain.outByEmployeeInfo.contract = selectedRows[0].contract;
            this.domain.outByEmployeeInfo.priority = selectedRows[0].priorityRating; /* TODO: type check */
            // this.recordIsEdited();
        }
    }

    openContractFindFormModal(): void {
        // openContractFindForm( this, false );
        showModal('#contractQuery');
        this.contractFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    contractFindFormGridClickOK ( rowsData: ContractFindFormEvent ): void {
        hideModal('#contractQuery');
        this.domain.outByEmployeeInfo.contract = rowsData[0].contract;
        // this.recordIsEdited();
    }

    openWorkOrderFindFormModal(): void {
        showModal("#WorkOrderFind");
        // openWorkOrderFindForm(this);
        this.workOrderFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        })
    }
    selectWorkOrderFind(rowData: WorkOrderFindFormEvent): void {
        hideModal('#WorkOrderFind');
        this.domain.outByEmployeeInfo.workOrder = rowData.workOrder;
        this.domain.outByEmployeeInfo.project = rowData.project;
        this.domain.outByEmployeeInfo.contract = rowData.contract;
        // this.recordIsEdited();
    }

    openProgramFindFormModal(): void {
        showModal('#programQuery');
        let lookupParams: any = undefined;
        if (this.domain.gtSetup
            && this.domain.gtSetup.useProjectToProgram == "T"
            && this.domain.outByEmployeeInfo.project) {
            lookupParams = {
                "useProjectToProgram": "T",
                "project":             this.domain.outByEmployeeInfo.project,
            };
        }
        // openProgramFindForm( this, lookupParams);
        this.programFindFormComponent.loadComponent().then(element => {
            element.showFindForm(lookupParams, false);
        });
    }

    programFindFormGridClickOK ( selectedRows: ProgramFindFormEvent ): void {
        hideModal('#programQuery');
        this.domain.outByEmployeeInfo.programCode = selectedRows[0].programCode;
        // this.recordIsEdited();
    }

    openWorkCenterFindFormModal(): void {
        // openWorkCenterFindForm(this);
        this.workCenterFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent): void {
        hideModal('#workCenterQuery');
        if (selectedListRow) {
            this.domain.outByEmployeeInfo.workCenter = selectedListRow[0].workCenter;
            // this.recordIsEdited();
        }
    }

    // Check out click process start
    // performCheckOutTool(){
    //     let params ={

    //     }
    // }

    togglePrintOutLabels(): void {
        this.printSelection = "A";
        this.employeeCheckedOutGridContainer = 'employeeCheckedOutGridContainer';
        this.employeeCheckedOutGridConfig = this.employeeCheckedOutGridConfig1();
        if (lodash.size(this.domain.toolListForLabelPrinting) > 0) {
            let params: GetToolsForLabelRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "toolNums":     this.domain.toolListForLabelPrinting,
            };
            this.outByEmployeeService.getToolForLabelPrinting(params).subscribe(data => {
                this.domain.employeeCheckedOutTempList = data.toolList ? data.toolList : [];
                for (let i = 0; i < this.domain.employeeCheckedOutTempList.length; i++) {
                    if (this.domain.employeeCheckedOutTempList[i].lastCalDate) {
                        this.domain.employeeCheckedOutTempList[i].lastCalDate = dateToFrmtDate(this.domain.employeeCheckedOutTempList[i].lastCalDate);
                    }
                    if (this.domain.employeeCheckedOutTempList[i].calDueDate) {
                        this.domain.employeeCheckedOutTempList[i].calDueDate = dateToFrmtDate(this.domain.employeeCheckedOutTempList[i].calDueDate);
                    }
                }
                if (this.domain.employeeCheckedOutTempList.length == 1) {
                    this.fetchLabels();
                } else {
                    showModal('#employeeCheckedOutModal');
                    this.printOptionChangedToAll();
                }
            });
        } else {
            this.domain.employeeCheckedOutTempList = [];
        }
    }

    employeeCheckedOutGridConfig1(): TipGridConfig<any> { /* TODO: change name of the function (remote '1' from the name) */
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.employeeCheckedOutGridContainer);
        gridConfig.columns = this.outByEmployeeService.getEmployeeCheckedOutColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.printSelection == 'A') {
                e.component.selectAll();
            }
        };
        return gridConfig;
    }

    printOptionChangedToAll(): void {
        gridSelectAll(this.employeeCheckedOutGridContainer);
    }

    fetchLabels(): void {
        let selectedRows: any = [];
        if (this.printSelection == "S") {
            let dataGrid: dxDataGrid = this.gridListComponent.getGridInstance();
            selectedRows = dataGrid.getSelectedRowsData();
        } else {
            selectedRows = this.domain.employeeCheckedOutTempList;
        }
        if (this.userData.businessUnitObj.printCsvLblFile == "P") {
            if (lodash.size(selectedRows) > 0) {
                let params: DownloadAttachmentHttpParams = {
                    name: 'gt/downloadTransactionOutPDF',
                    method: 'POST',
                    fields: {
                        "data": JSON.stringify(this.prepParamsForReportCvs(selectedRows))
                    }
                };
                this.tipDownloadFileComponent.downloadFileFromServer(params);
            }
        } else if (this.userData.businessUnitObj.printCsvLblFile == "C") {
            let params: DownloadAttachmentHttpParams = {
                name: 'gt/downloadTransactionOutCSV',
                method: 'POST',
                fields: {  
                    "data": JSON.stringify(this.prepParamsForReportCvs(selectedRows))
                }
            };
            this.tipDownloadFileComponent.downloadFileFromServer(params).then(success => {
                if (success) {
                    // this.$scope.$emit("SET_WARNING_MESS", this.vari[0].CSV_CREATED);
                    this.domain.dispatchEvent("SET_WARNING_MESS", this.getVariMessage('CSV_CREATED'));
                    showModal('#warningMess');
                }
            });
        } else {
            if (lodash.size(selectedRows) > 0) {
                this.saveLabelData(selectedRows);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('NO_CHECKED_OUT_RECORD_SELECTED'), MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    saveLabelData(selectedRows: any): void {
        // let gtTransactionCSVData = this.cParamsForReportCvs(selectedRows); /* TODO: did not find any cParamsForReportCvs() function */
        let gtTransactionCSVData: GtTransactionOutCvsDTO = this.prepParamsForReportCvs(selectedRows);
        let params: SaveLabelDataRequestDTO = {
            "businessUnit":         this.userData.businessUnit,
            "gtTransactionCSVData": gtTransactionCSVData
        };

        this.outByEmployeeService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('CHECKED_OUT_LABEL_RECORD_SAVED'), MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForReportCvs (rows: any): GtTransactionOutCvsDTO {
        return {
            "toolNum": rows[0].toolNum,
            "labelType": "v7",
            "cvsList": rows.map( entry => {
                return {
                    "toolNum":      entry.toolNum,
                    "calDueDate":   entry.calDueDate,
                    "locationCode": entry.locationCode
                };
            } )
        };
    }

    constructDownloadForm (rows): HTMLFormElement { // TODO: discuss. no usage of this function
        //this.API_BASE_URL = this.dataService.API_BASE_URL;
        this.API_BASE_URL = this.tipSharedService.angularDataService.getBaseApiUrl();
        let url: string = this.API_BASE_URL + 'gt/downloadTransactionOutPDF';
        let form: HTMLFormElement = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form, rows );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form: HTMLFormElement, rows: any ): void {
        let params: string = JSON.stringify( this.prepParamsForReportCvs(rows) );

        let hiddenField: HTMLInputElement = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", params );
        form.appendChild( hiddenField );
        //let params = this.prepParamsForReportCvs(rows);

        // Object.keys( params ).forEach( function ( key ) {
        //     var value = params[key];

        //     var hiddenField = document.createElement( "input" );
        //     hiddenField.setAttribute( "type", "hidden" );
        //     hiddenField.setAttribute( "name", key );
        //     hiddenField.setAttribute( "value", value );

        //     form.appendChild( hiddenField );
        // } );
    }

    prepParamsForReport (row: any): any { // TODO: no use for this function
        return {
            "toolNum":      row.toolNum,
            "locationCode": row.locationCode,
            "calDueDate":   row.calDueDate,
        };
    }

    // downloadFile(data) {
    //     let self = this;
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + '/gt/downloadTransactionOutPDF';
    //     let downloadFileParams = {};
    //     downloadFileParams.toolNum = data.toolNum;
    //     downloadFileParams.locationCode = data.locationCode;
    //     downloadFileParams.calDueDate = data.calDueDate;
    //     //downloadFileParams.businessUnit = data.businessUnit;
    //     downloadFileParams._csrf = this.xsrf;
    //     this.dataService.updateRequests(false); //Show load panel
    //     return this.$http({
    //         "method":  'POST',
    //         "url":     url,
    //         "data":    'toolNum=' + data.toolNum + '&locationCode=' + data.locationCode + '&calDueDate=' + data.calDueDate + '&_csrf=' + data._csrf,
    //         "headers": {
    //             'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    //             'Accept':       'text/html, */*'
    //         },
    //         "responseType": 'arraybuffer'
    //     }).then(function (resp, status) {
    //         self.dataService.updateReponses(false); //Hide load panel
    //         let respData = resp.data;
    //         console.log('success');
    //         let headers = new Headers();

    //         var filename = headers['x-filename'];
    //         var contentType = headers['content-type'];

    //         var linkElement = document.createElement('a');
    //         try {
    //             var blob = new Blob([ respData ], { "type": contentType });
    //             var downloadUrl = window.URL.createObjectURL(blob);

    //             linkElement.setAttribute('href', downloadUrl);
    //             linkElement.setAttribute("download", data.filename);

    //             var clickEvent = new MouseEvent("click", {
    //                 "view":       window,
    //                 "bubbles":    true,
    //                 "cancelable": false
    //             });
    //             linkElement.dispatchEvent(clickEvent);
    //         } catch (ex) {
    //             console.log(ex);
    //         }
    //         return true;
    //     },
    //     function (response) {
    //         self.dataService.updateReponses(false);
    //         console.log('error');
    //         return false;
    //     });
    // }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = !this.domain.byEmpCommentEditable; // TODO:  set readonly from html
        editorConfig.bindingOptions = {
            "value":    this.domain.outByEmployeeInfo.commentsText,
            "readOnly": !this.domain.byEmpCommentEditable,
            "disabled": false
        };
        setHtmlConfigToComponent(this.checkOutCommentsHtmlEditorComponent, editorConfig);
    }

    setProjectAndContractFromWorkOrder(): void {
        if (isNullOrEmpty(this.domain.outByEmployeeInfo.workOrder)) {
            return;
        }

        let params: WorkOrderRequestDTO = {
            "workOrder":    this.domain.outByEmployeeInfo.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.outByEmployeeService.getWorkOrder(params).subscribe(data => {
            if (data.workOrder) {
                this.domain.outByEmployeeInfo.project = data.workOrder.project;
                this.domain.outByEmployeeInfo.contract = data.workOrder.contract;
            }
        });
    }
}
